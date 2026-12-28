/** @jsxImportSource @emotion/react */
"use client";
import { forwardRef, memo } from "react";
import {
  FlatStyleProps,
  componentCss,
  nativeProps,
} from "../../styles/flatProps.js";
import { Checkbox as CheckboxAntd, type CheckboxProps } from "antd";

export interface CheckboxPropsExtended
  extends Omit<CheckboxProps, "style" | keyof FlatStyleProps>,
    FlatStyleProps {
  label?: string;
}
export const Checkbox = memo(
  forwardRef<HTMLElement, CheckboxPropsExtended>((props, ref) => (
    <CheckboxAntd
      {...nativeProps(props, ["label", "onChange"])}
      onChange={(event) => {
        props.onChange?.(event);
        props.onPropsChange?.({ checked: event.target.checked });
      }}
      ref={(checkboxRef) => {
        const element = checkboxRef?.nativeElement?.parentElement;
        if (element && ref) {
          if (typeof ref === "function") ref(element);
          else ref.current = element;
        }
      }}
      css={componentCss(props)}
    >
      {props.label}
    </CheckboxAntd>
  )),
);
