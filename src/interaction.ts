"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import debounce from "lodash/debounce.js";
import isEqual from "lodash/isEqual.js";

/** A shallow patch: each entry replaces one public component prop. */
export type ComponentPropsPatch = Record<string, unknown>;

export interface ComponentInteractionProps {
  onPropsChange?: (patch: ComponentPropsPatch) => void;
}

/** Buffered UI editing with external props as the authoritative source. */
export function useInteractiveProp<T>(
  value: T | undefined,
  defaultValue: T,
  onChange: ((value: T) => void) | undefined,
  delay = 0,
): readonly [T, (value: T) => void] {
  const [localValue, setLocalValue] = useState(value ?? defaultValue);
  const previousValue = useRef(value);
  const latestValue = useRef(localValue);
  const callback = useRef(onChange);
  callback.current = onChange;
  const notify = useMemo(
    () => debounce((next: T) => callback.current?.(next), delay),
    [delay],
  );

  useEffect(() => {
    if (isEqual(previousValue.current, value)) return;
    previousValue.current = value;
    const next = value ?? defaultValue;
    // An echo acknowledges the edit; a different external value supersedes it.
    if (!isEqual(next, latestValue.current)) notify.cancel();
    latestValue.current = next;
    setLocalValue(next);
  }, [value, defaultValue, notify]);
  useEffect(() => {
    if (!onChange) notify.cancel();
  }, [onChange, notify]);
  useEffect(() => () => notify.cancel(), [notify]);

  return [
    onChange ? localValue : (value ?? localValue),
    (next: T) => {
      latestValue.current = next;
      setLocalValue(next);
      if (!callback.current) return;
      if (delay > 0) notify(next);
      else callback.current(next);
    },
  ];
}
