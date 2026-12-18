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
import { HTMLAttributes } from "react";

export interface ContainerProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "style" | keyof FlatStyleProps>,
    FlatStyleProps {
  heightMode?: "auto" | "fixed";
}
export const ContainerSelector: UserComponent<ContainerProps> = (props) => (
  <Selector as={Container} props={props} />
);
export const Container = memo(
  forwardRef<HTMLDivElement, ContainerProps>((props, ref) => (
    <div
      {...nativeProps(props)}
      ref={ref}
      css={componentCss(props, {
        position: "relative",
        overflow: props.heightMode === "auto" ? "auto" : undefined,
      })}
    >
      {props.children}
    </div>
  )),
);
