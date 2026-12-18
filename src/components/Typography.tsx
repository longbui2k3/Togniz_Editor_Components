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
import { Typography as TypographyAntd } from "antd";
import { TextProps } from "antd/es/typography/Text";
import { TitleProps } from "antd/es/typography/Title";
import { LinkProps } from "antd/es/typography/Link";
import { ParagraphProps } from "antd/es/typography/Paragraph";

export interface TextPropsExtended
  extends Omit<TextProps, "style" | keyof FlatStyleProps>,
    FlatStyleProps {
  text?: string;
}
export const TextSelector: UserComponent<TextPropsExtended> = (props) => (
  <Selector as={Text} props={props} />
);
export const Text = memo(
  forwardRef<HTMLSpanElement, TextPropsExtended>((props, ref) => (
    <TypographyAntd.Text
      {...nativeProps(props, ["text"])}
      ref={ref}
      css={componentCss(props)}
    >
      {props.text}
    </TypographyAntd.Text>
  )),
);

export interface TitlePropsExtended
  extends Omit<TitleProps, "style" | keyof FlatStyleProps>,
    FlatStyleProps {
  text?: string;
}
export const TitleSelector: UserComponent<TitlePropsExtended> = (props) => (
  <Selector as={Title} props={props} />
);
export const Title = memo(
  forwardRef<HTMLElement, TitlePropsExtended>((props, ref) => (
    <TypographyAntd.Title
      {...nativeProps(props, ["text"])}
      ref={ref}
      css={componentCss(props)}
    >
      {props.text}
    </TypographyAntd.Title>
  )),
);

export interface LinkPropsExtended
  extends Omit<LinkProps, "style" | keyof FlatStyleProps>,
    FlatStyleProps {
  text?: string;
}
export const LinkSelector: UserComponent<LinkPropsExtended> = (props) => (
  <Selector as={Link} props={props} />
);
export const Link = memo(
  forwardRef<HTMLElement, LinkPropsExtended>((props, ref) => (
    <TypographyAntd.Link
      {...nativeProps(props, ["text"])}
      ref={ref}
      css={componentCss(props)}
    >
      {props.text}
    </TypographyAntd.Link>
  )),
);

export interface ParagraphPropsExtended
  extends Omit<ParagraphProps, "style" | keyof FlatStyleProps>,
    FlatStyleProps {
  text?: string;
}
export const ParagraphSelector: UserComponent<ParagraphPropsExtended> = (
  props,
) => <Selector as={Paragraph} props={props} />;
export const Paragraph = memo(
  forwardRef<HTMLDivElement, ParagraphPropsExtended>((props, ref) => (
    <TypographyAntd.Paragraph
      {...nativeProps(props, ["text"])}
      ref={ref}
      css={componentCss(props)}
    >
      {props.text}
    </TypographyAntd.Paragraph>
  )),
);
