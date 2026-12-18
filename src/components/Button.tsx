/** @jsxImportSource @emotion/react */
"use client";
import { UserComponent } from "@craftjs/core";
import { Button as ButtonAntd, type ButtonProps } from "antd";
import { CSSObject } from "@emotion/react";
import { forwardRef, memo } from "react";
import { removeUndefinedValues } from "../utils/removeUndefinedValues.js";
import { Selector } from "../editor/Selector.js";
import {
  FlatStyleProps,
  FlatIcon,
  componentCss,
  nativeProps,
} from "../styles/flatProps.js";

export interface ButtonPropsExtended
  extends Omit<
      ButtonProps,
      | "icon"
      | "onClick"
      | "style"
      | "styles"
      | "classNames"
      | "loading"
      | keyof FlatStyleProps
    >,
    FlatStyleProps {
  content?: string;
  icon?: string;
  iconSize?: number;
  iconColor?: string;
  loading?: boolean;
  align?: "left" | "center" | "right";
  wrapText?: boolean;
}

export const ButtonSelector: UserComponent<ButtonPropsExtended> = (props) => (
  <Selector as={Button} props={props} />
);

export const Button = memo(
  forwardRef<HTMLButtonElement, ButtonPropsExtended>((props, ref) => (
    <ButtonAntd
      ref={ref}
      {...nativeProps(props, [
        "content",
        "icon",
        "iconSize",
        "iconColor",
        "align",
        "wrapText",
        "onClick",
      ])}
      icon={
        props.icon ? (
          <FlatIcon
            name={props.icon}
            size={props.iconSize}
            color={props.iconColor}
          />
        ) : undefined
      }
      css={[
        ...componentCss(props),
        removeUndefinedValues<CSSObject>({
          justifyContent: props.align
            ? { left: "flex-start", center: "center", right: "flex-end" }[
                props.align
              ]
            : undefined,
          textAlign: props.align,
          whiteSpace:
            props.wrapText === undefined
              ? undefined
              : props.wrapText
                ? "normal"
                : "nowrap",
          overflowWrap:
            props.wrapText === undefined
              ? undefined
              : props.wrapText
                ? "anywhere"
                : "normal",
        }),
      ]}
    >
      {props.content}
    </ButtonAntd>
  )),
);
