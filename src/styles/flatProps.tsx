"use client";

import { css, CSSObject } from "@emotion/react";
import { CSSProperties } from "react";
import omit from "lodash/omit.js";
import { getIconsMap } from "../icons/getIconsMap.js";
import { removeUndefinedValues } from "../utils/removeUndefinedValues.js";
import type { ComponentInteractionProps } from "../interaction.js";

/** Scalar visual props shared by canvas components; each model selects its useful controls. */
export interface FlatStyleProps extends ComponentInteractionProps {
  textColor?: string;
  backgroundColor?: string;
  fontSize?: number;
  fontWeight?: CSSProperties["fontWeight"];
  fontFamily?: string;
  lineHeight?: number;
  letterSpacing?: number;
  textAlign?: CSSProperties["textAlign"];
  borderColor?: string;
  borderWidth?: number;
  borderStyle?: CSSProperties["borderStyle"];
  borderRadius?: number;
  paddingTop?: number;
  paddingRight?: number;
  paddingBottom?: number;
  paddingLeft?: number;
  marginTop?: number;
  marginRight?: number;
  marginBottom?: number;
  marginLeft?: number;
  opacity?: number;
  overflow?: CSSProperties["overflow"];
  objectFit?: CSSProperties["objectFit"];
  objectPosition?: string;
  display?: CSSProperties["display"];
  flexDirection?: CSSProperties["flexDirection"];
  justifyContent?: CSSProperties["justifyContent"];
  alignItems?: CSSProperties["alignItems"];
  gap?: number;
  width?: number;
  height?: number;
}

const styleKeys = [
  "backgroundColor",
  "fontSize",
  "fontWeight",
  "fontFamily",
  "lineHeight",
  "letterSpacing",
  "textAlign",
  "borderColor",
  "borderWidth",
  "borderStyle",
  "borderRadius",
  "paddingTop",
  "paddingRight",
  "paddingBottom",
  "paddingLeft",
  "marginTop",
  "marginRight",
  "marginBottom",
  "marginLeft",
  "opacity",
  "overflow",
  "objectFit",
  "objectPosition",
  "display",
  "flexDirection",
  "justifyContent",
  "alignItems",
  "gap",
] as const;

const internalKeys = [
  "onPropsChange",
  "isElement",
  "elementId",
  ...styleKeys,
  "textColor",
  "width",
  "height",
  "style",
  "baseStyle",
  "styles",
  "classNames",
  "widthGrid",
  "heightGrid",
  "leftGrid",
  "topGrid",
  "heightMode",
  "gridMode",
  "responsiveBehavior",
  "enable",
  "isPercent",
  "isReversed",
];

export function flatStyles(props: FlatStyleProps): CSSProperties {
  return {
    ...removeUndefinedValues(
      Object.fromEntries(styleKeys.map((key) => [key, props[key]])),
    ),
    ...removeUndefinedValues({ color: props.textColor }),
  };
}

/** Read-only compatibility for canvases saved with the former object prop contract. */
export function legacyProps<T extends object>(props: object): T {
  return props as T;
}

export function componentCss(
  props: FlatStyleProps,
  defaults: CSSProperties = {},
) {
  const legacy = legacyProps<{ baseStyle?: string; style?: CSSProperties }>(
    props,
  );
  return [
    css(legacy.baseStyle),
    {
      width: props.width,
      height: props.height,
      ...defaults,
      ...legacy.style,
      ...flatStyles(props),
    } as CSSObject,
  ];
}

export function nativeProps<T extends FlatStyleProps>(
  props: T,
  extraKeys: string[] = [],
) {
  return omit(props, [...internalKeys, ...extraKeys]);
}

export function FlatIcon({
  name,
  size,
  color,
}: {
  name?: unknown;
  size?: number;
  color?: string;
}) {
  const legacy =
    name && typeof name === "object"
      ? (name as { component?: string; style?: CSSProperties })
      : undefined;
  const key = typeof name === "string" ? name : legacy?.component;
  const Icon = key ? getIconsMap()[key] : undefined;
  if (!Icon || !("$$typeof" in Icon)) return null;
  return (
    <Icon
      style={{
        ...legacy?.style,
        ...removeUndefinedValues({ fontSize: size, color }),
      }}
    />
  );
}

/** Invalid drafts preserve the previous value until the JSON editor contains valid JSON. */
export function parseJsonValue<T>(value: string | undefined, fallback: T): T {
  if (value === undefined) return fallback;
  if (!value.trim()) return undefined as T;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}
