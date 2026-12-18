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
import { Layout as LayoutAntd } from "antd";
import { BasicProps } from "antd/es/layout/layout";

export interface LayoutPropsExtended
  extends Omit<BasicProps, "style" | keyof FlatStyleProps>,
    FlatStyleProps {
  hasSider?: boolean;
}

export const LayoutSelector: UserComponent<LayoutPropsExtended> = (props) => (
  <Selector as={Layout} props={props} />
);
export const Layout = memo(
  forwardRef<HTMLElement, LayoutPropsExtended>((props, ref) => (
    <LayoutAntd {...nativeProps(props)} ref={ref} css={componentCss(props)}>
      {props.children}
    </LayoutAntd>
  )),
);

export const HeaderSelector: UserComponent<LayoutPropsExtended> = (props) => (
  <Selector as={Header} props={props} />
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

export const ContentSelector: UserComponent<LayoutPropsExtended> = (props) => (
  <Selector as={Content} props={props} />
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

export const FooterSelector: UserComponent<LayoutPropsExtended> = (props) => (
  <Selector as={Footer} props={props} />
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
