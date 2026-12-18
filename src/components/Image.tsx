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
import { Image as ImageAntd, ImageProps } from "antd";
import { ComponentType, RefAttributes } from "react";

export interface ImagePropsExtended
  extends Omit<ImageProps, "style" | keyof FlatStyleProps>,
    FlatStyleProps {}
const ImageWithRef = ImageAntd as ComponentType<
  ImageProps & RefAttributes<HTMLDivElement>
>;
export const ImageSelector: UserComponent<ImagePropsExtended> = (props) => (
  <Selector as={Image} props={props} />
);
export const Image = memo(
  forwardRef<HTMLDivElement, ImagePropsExtended>((props, ref) => (
    <ImageWithRef
      {...nativeProps(props)}
      ref={ref}
      css={componentCss(props)}
      width={props.width}
      height={props.height}
    />
  )),
);
