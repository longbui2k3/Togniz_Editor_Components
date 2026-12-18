/** @jsxImportSource @emotion/react */
"use client";
import { UserComponent } from "@craftjs/core";
import { forwardRef, memo } from "react";
import { Selector } from "../editor/Selector.js";
import {
  FlatStyleProps,
  componentCss,
  nativeProps,
} from "../styles/flatProps.js";
import { Checkbox as CheckboxAntd, type CheckboxProps } from "antd";

export interface CheckboxPropsExtended
  extends Omit<CheckboxProps, "style" | keyof FlatStyleProps>,
    FlatStyleProps {
  label?: string;
}
export const CheckboxSelector: UserComponent<CheckboxPropsExtended> = (
  props,
) => <Selector as={Checkbox} props={props} />;
export const Checkbox = memo(
  forwardRef<HTMLElement, CheckboxPropsExtended>((props, ref) => (
    <CheckboxAntd
      {...nativeProps(props, ["label"])}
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
