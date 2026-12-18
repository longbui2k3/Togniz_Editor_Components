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
import { Rate as AntdRate, RateProps } from "antd";

export interface RatePropsExtended
  extends Omit<RateProps, "style" | keyof FlatStyleProps>,
    FlatStyleProps {}
export const RateSelector: UserComponent<RatePropsExtended> = (props) => (
  <Selector as={Rate} props={props} />
);
export const Rate = memo(
  forwardRef<HTMLDivElement, RatePropsExtended>((props, ref) => (
    <div ref={ref} style={{ width: props.width, height: props.height }}>
      <AntdRate
        {...nativeProps(props)}
        css={componentCss(props)}
        count={Number(props.count ?? 5)}
      />
    </div>
  )),
);
