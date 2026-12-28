/** @jsxImportSource @emotion/react */
"use client";
import { Carousel as CarouselAntd, CarouselProps } from "antd";
import { forwardRef, ReactNode, memo } from "react";
import {
  FlatStyleProps,
  componentCss,
  nativeProps,
} from "../../styles/flatProps.js";

export interface CarouselPropsExtended
  extends Omit<CarouselProps, "style" | keyof FlatStyleProps>,
    FlatStyleProps {}

export const Carousel = memo(
  forwardRef<HTMLDivElement, CarouselPropsExtended>(
    (props: CarouselPropsExtended, ref) => {
      const actualChildren = Array.isArray(props.children)
        ? props.children
        : props.children &&
            typeof props.children === "object" &&
            "props" in props.children
          ? ((props.children as any).props?.children as ReactNode[])
          : [];
      return (
        <div
          ref={ref}
          style={{
            width: props.width ?? "100%",
            height: props.height,
            minWidth: 0,
            maxWidth: "100%",
            overflow: "hidden",
          }}
        >
          <CarouselAntd
            {...nativeProps(props, ["infinite"])}
            infinite={false}
            css={componentCss(props)}
            rows={Number(props.rows || 1)}
            slidesPerRow={Number(props.slidesPerRow || 1)}
            slidesToShow={Number(props.slidesToShow || 1)}
          >
            {actualChildren || []}
          </CarouselAntd>
        </div>
      );
    },
  ),
);
