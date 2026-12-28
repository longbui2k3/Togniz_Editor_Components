/** @jsxImportSource @emotion/react */
"use client";
import { forwardRef, memo } from "react";
import {
  FlatStyleProps,
  componentCss,
  nativeProps,
} from "../../styles/flatProps.js";
import { Layout as LayoutAntd } from "antd";
import { BasicProps } from "antd/es/layout/layout";

export interface LayoutPropsExtended
  extends Omit<BasicProps, "style" | keyof FlatStyleProps>,
    FlatStyleProps {
  hasSider?: boolean;
}
export const Layout = memo(
  forwardRef<HTMLElement, LayoutPropsExtended>((props, ref) => (
    <LayoutAntd {...nativeProps(props)} ref={ref} css={componentCss(props)}>
      {props.children}
    </LayoutAntd>
  )),
);
export const Header = memo(
  forwardRef<HTMLElement, LayoutPropsExtended>((props, ref) => (
    <LayoutAntd.Header
      {...nativeProps(props, ["hasSider"])}
      ref={ref}
      css={componentCss(props)}
    >
      {props.children}
    </LayoutAntd.Header>
  )),
);
export const Content = memo(
  forwardRef<HTMLElement, LayoutPropsExtended>((props, ref) => (
    <LayoutAntd.Content
      {...nativeProps(props, ["hasSider"])}
      ref={ref}
      css={componentCss(props)}
    >
      {props.children}
    </LayoutAntd.Content>
  )),
);
export const Footer = memo(
  forwardRef<HTMLElement, LayoutPropsExtended>((props, ref) => (
    <LayoutAntd.Footer
      {...nativeProps(props, ["hasSider"])}
      ref={ref}
      css={componentCss(props)}
    >
      {props.children}
    </LayoutAntd.Footer>
  )),
);
