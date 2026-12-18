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
import { Row as RowAntd, Col as ColAntd, RowProps, ColProps } from "antd";
import { legacyProps } from "../styles/flatProps.js";

export interface RowPropsExtended
  extends Omit<RowProps, "style" | "gutter" | keyof FlatStyleProps>,
    FlatStyleProps {
  gutterHorizontal?: number;
  gutterVertical?: number;
}
export interface ColPropsExtended
  extends Omit<ColProps, "style" | keyof FlatStyleProps>,
    FlatStyleProps {}
export const RowSelector: UserComponent<RowPropsExtended> = (props) => (
  <Selector as={Row} props={props} />
);
export const ColSelector: UserComponent<ColPropsExtended> = (props) => (
  <Selector as={Col} props={props} />
);
export const Row = memo(
  forwardRef<HTMLDivElement, RowPropsExtended>((props, ref) => {
    const legacy = legacyProps<Pick<RowProps, "gutter">>(props);
    const previous = Array.isArray(legacy.gutter)
      ? legacy.gutter
      : [legacy.gutter, 0];
    const gutter: RowProps["gutter"] =
      props.gutterHorizontal !== undefined || props.gutterVertical !== undefined
        ? [
            props.gutterHorizontal ?? previous[0],
            props.gutterVertical ?? previous[1],
          ]
        : legacy.gutter;
    return (
      <RowAntd
        {...nativeProps(props, [
          "gutterHorizontal",
          "gutterVertical",
          "gutter",
        ])}
        ref={ref}
        gutter={gutter}
        css={componentCss(props)}
      />
    );
  }),
);
export const Col = memo(
  forwardRef<HTMLDivElement, ColPropsExtended>((props, ref) => (
    <ColAntd {...nativeProps(props)} ref={ref} css={componentCss(props)} />
  )),
);
