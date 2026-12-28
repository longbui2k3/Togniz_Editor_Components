/** @jsxImportSource @emotion/react */
"use client";
import { Input as InputAntd, type InputProps } from "antd";
import { forwardRef, memo } from "react";
import { useInteractiveProp } from "../../interaction.js";
import {
  FlatStyleProps,
  FlatIcon,
  componentCss,
  nativeProps,
  legacyProps,
} from "../../styles/flatProps.js";

export interface InputPropsExtended
  extends Omit<
      InputProps,
      "prefix" | "suffix" | "style" | keyof FlatStyleProps
    >,
    FlatStyleProps {
  /** Trailing value notification, 300 ms after typing stops. onChange stays immediate. */
  onValueChange?: (value: string) => void;
  prefixIcon?: string;
  prefixIconSize?: number;
  prefixIconColor?: string;
  suffixIcon?: string;
  suffixIconSize?: number;
  suffixIconColor?: string;
}

export const Input = memo(
  forwardRef<HTMLElement, InputPropsExtended>((props, ref) => {
    const [value, changeValue] = useInteractiveProp<InputProps["value"]>(
      props.value,
      props.defaultValue ?? "",
      props.onPropsChange || props.onValueChange
        ? (next) => {
            props.onValueChange?.(String(next ?? ""));
            props.onPropsChange?.({ value: next });
          }
        : undefined,
      300,
    );

    const legacy = legacyProps<{ prefix?: unknown; suffix?: unknown }>(props);
    return (
      <InputAntd
        {...nativeProps(props, [
          "value",
          "defaultValue",
          "onChange",
          "onValueChange",
          "prefix",
          "suffix",
          "prefixIcon",
          "prefixIconSize",
          "prefixIconColor",
          "suffixIcon",
          "suffixIconSize",
          "suffixIconColor",
        ])}
        value={value}
        onChange={(event) => {
          const value = event.target.value;
          changeValue(value);
          props.onChange?.(event);
        }}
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
