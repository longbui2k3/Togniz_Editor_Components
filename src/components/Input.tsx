/** @jsxImportSource @emotion/react */
"use client";
import { UserComponent, useNode } from "@craftjs/core";
import { Input as InputAntd, type InputProps } from "antd";
import { forwardRef, useState, useEffect, useMemo, memo } from "react";
import {
  FlatStyleProps,
  FlatIcon,
  componentCss,
  nativeProps,
  legacyProps,
} from "../styles/flatProps.js";
import debounce from "lodash/debounce.js";
import { Selector } from "../editor/Selector.js";

export interface InputPropsExtended
  extends Omit<
      InputProps,
      "prefix" | "suffix" | "style" | keyof FlatStyleProps
    >,
    FlatStyleProps {
  prefixIcon?: string;
  prefixIconSize?: number;
  prefixIconColor?: string;
  suffixIcon?: string;
  suffixIconSize?: number;
  suffixIconColor?: string;
}

export const InputSelector: UserComponent<InputPropsExtended> = (
  props: InputPropsExtended,
) => {
  const {
    actions: { setProp },
  } = useNode(() => ({}));

  const [localValue, setLocalValue] = useState(props.value ?? "");

  useEffect(() => {
    setLocalValue(props.value ?? "");
  }, [props.value]);

  const debouncedSetProp = useMemo(() => {
    return debounce((val: string) => {
      setProp((prop: any) => {
        prop.value = val;
      });
    }, 300);
  }, [setProp]);

  useEffect(() => {
    return () => {
      debouncedSetProp.cancel();
    };
  }, [debouncedSetProp]);

  return (
    <Selector
      as={Input}
      props={{
        ...props,
        value: localValue,
        onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
          const val = e.target.value;
          setLocalValue(val);
          debouncedSetProp(val);
        },
      }}
    />
  );
};

export const Input = memo(
  forwardRef<HTMLElement, InputPropsExtended>((props, ref) => {
    const legacy = legacyProps<{ prefix?: unknown; suffix?: unknown }>(props);
    return (
      <InputAntd
        {...nativeProps(props, [
          "prefix",
          "suffix",
          "prefixIcon",
          "prefixIconSize",
          "prefixIconColor",
          "suffixIcon",
          "suffixIconSize",
          "suffixIconColor",
        ])}
        ref={(inputRef) => {
          const element = inputRef?.nativeElement;
          if (element && ref) {
            if (typeof ref === "function") ref(element);
            else ref.current = element;
          }
        }}
        prefix={
          props.prefixIcon ||
          (props.prefixIcon === undefined && legacy.prefix) ? (
            <FlatIcon
              name={props.prefixIcon ?? legacy.prefix}
              size={props.prefixIconSize}
              color={props.prefixIconColor}
            />
          ) : undefined
        }
        suffix={
          props.suffixIcon ||
          (props.suffixIcon === undefined && legacy.suffix) ? (
            <FlatIcon
              name={props.suffixIcon ?? legacy.suffix}
              size={props.suffixIconSize}
              color={props.suffixIconColor}
            />
          ) : undefined
        }
        css={componentCss(props)}
      />
    );
  }),
);
