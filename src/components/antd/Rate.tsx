/** @jsxImportSource @emotion/react */
"use client";
import { forwardRef, memo } from "react";
import {
  FlatStyleProps,
  componentCss,
  nativeProps,
} from "../../styles/flatProps.js";
import { Rate as AntdRate, RateProps } from "antd";

export interface RatePropsExtended
  extends Omit<RateProps, "style" | keyof FlatStyleProps>,
    FlatStyleProps {}
export const Rate = memo(
  forwardRef<HTMLDivElement, RatePropsExtended>((props, ref) => (
    <div ref={ref} style={{ width: props.width, height: props.height }}>
      <AntdRate
        {...nativeProps(props, ["onChange"])}
        onChange={(value) => {
          props.onChange?.(value);
          props.onPropsChange?.({ value });
        }}
        css={componentCss(props)}
        count={Number(props.count ?? 5)}
      />
    </div>
  )),
);
