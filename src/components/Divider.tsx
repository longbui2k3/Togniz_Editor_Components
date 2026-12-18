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
import { Divider as DividerAntd, type DividerProps } from "antd";
import { ComponentType, RefAttributes } from "react";

export interface DividerPropsExtended
  extends Omit<DividerProps, "style" | keyof FlatStyleProps>,
    FlatStyleProps {}
const DividerWithRef = DividerAntd as ComponentType<
  DividerProps & RefAttributes<HTMLDivElement>
>;
export const DividerSelector: UserComponent<DividerPropsExtended> = (props) => (
  <Selector as={Divider} props={props} />
);
export const Divider = memo(
  forwardRef<HTMLDivElement, DividerPropsExtended>((props, ref) => (
    <DividerWithRef
      {...nativeProps(props)}
      ref={ref}
      css={[
        ...componentCss(props),
        {
          width: undefined,
          height: props.type === "vertical" ? "100%" : undefined,
        },
      ]}
    />
  )),
);
