/** @jsxImportSource @emotion/react */
"use client";
import { UserComponent } from "@craftjs/core";
import { Card as CardAntd, CardProps, ConfigProvider, Typography } from "antd";
import { CSSProperties, forwardRef, memo } from "react";
import { removeUndefinedValues } from "../utils/removeUndefinedValues.js";
import { Selector } from "../editor/Selector.js";
import {
  FlatStyleProps,
  componentCss,
  legacyProps,
  nativeProps,
} from "../styles/flatProps.js";

export interface CardPropsExtended
  extends Omit<CardProps, "style" | "title" | "cover" | keyof FlatStyleProps>,
    FlatStyleProps {
  titleText?: string;
  titleLevel?: 1 | 2 | 3 | 4 | 5;
  titleColor?: string;
  titleFontSize?: number;
  coverSrc?: string;
  coverAlt?: string;
  coverHeight?: number;
  coverObjectFit?: CSSProperties["objectFit"];
  metaTitle?: string;
  metaTitleLevel?: 1 | 2 | 3 | 4 | 5;
  metaTitleColor?: string;
  metaTitleFontSize?: number;
  metaDescription?: string;
  metaDescriptionColor?: string;
  metaDescriptionFontSize?: number;
  bodyPadding?: number;
}
export interface LegacyHeading {
  content?: string;
  level?: string | number;
  style?: CSSProperties;
}
export interface LegacyCardProps {
  title?: LegacyHeading;
  cover?: { src?: string; style?: CSSProperties };
  meta?: {
    title?: LegacyHeading;
    description?: { content?: string; style?: CSSProperties };
  };
  configProvider?: { bodyPadding?: number };
}
const cardKeys = [
  "title",
  "cover",
  "meta",
  "configProvider",
  "titleText",
  "titleLevel",
  "titleColor",
  "titleFontSize",
  "coverSrc",
  "coverAlt",
  "coverHeight",
  "coverObjectFit",
  "metaTitle",
  "metaTitleLevel",
  "metaTitleColor",
  "metaTitleFontSize",
  "metaDescription",
  "metaDescriptionColor",
  "metaDescriptionFontSize",
  "bodyPadding",
];
export const CardSelector: UserComponent<CardPropsExtended> = (props) => (
  <Selector as={Card} props={props} />
);
export const Card = memo(
  forwardRef<HTMLDivElement, CardPropsExtended>((props, ref) => {
    const legacy = legacyProps<LegacyCardProps>(props);
    const title = props.titleText ?? legacy.title?.content;
    const coverSrc = props.coverSrc ?? legacy.cover?.src;
    const metaTitle = props.metaTitle ?? legacy.meta?.title?.content;
    const metaDescription =
      props.metaDescription ?? legacy.meta?.description?.content;
    return (
      <div ref={ref} style={{ width: props.width, height: props.height }}>
        <ConfigProvider
          theme={{
            components: {
              Card: {
                ...legacy.configProvider,
                ...removeUndefinedValues({ bodyPadding: props.bodyPadding }),
              },
            },
          }}
        >
          <CardAntd
            {...nativeProps(props, cardKeys)}
            css={componentCss(props)}
            title={
              title ? (
                <Typography.Title
                  level={
                    (props.titleLevel ?? Number(legacy.title?.level ?? 5)) as
                      | 1
                      | 2
                      | 3
                      | 4
                      | 5
                  }
                  style={{
                    ...legacy.title?.style,
                    ...removeUndefinedValues({
                      color: props.titleColor,
                      fontSize: props.titleFontSize,
                    }),
                  }}
                >
                  {title}
                </Typography.Title>
              ) : undefined
            }
            cover={
              coverSrc ? (
                <img
                  src={coverSrc}
                  alt={props.coverAlt ?? ""}
                  style={{
                    ...legacy.cover?.style,
                    ...removeUndefinedValues({
                      height: props.coverHeight,
                      objectFit: props.coverObjectFit,
                    }),
                  }}
                />
              ) : undefined
            }
          >
            {props.children}
            {(metaTitle || metaDescription) && (
              <CardAntd.Meta
                title={
                  metaTitle ? (
                    <Typography.Title
                      level={
                        (props.metaTitleLevel ??
                          Number(legacy.meta?.title?.level ?? 5)) as
                          | 1
                          | 2
                          | 3
                          | 4
                          | 5
                      }
                      style={{
                        ...legacy.meta?.title?.style,
                        ...removeUndefinedValues({
                          color: props.metaTitleColor,
                          fontSize: props.metaTitleFontSize,
                        }),
                      }}
                    >
                      {metaTitle}
                    </Typography.Title>
                  ) : undefined
                }
                description={
                  metaDescription ? (
                    <Typography.Paragraph
                      style={{
                        ...legacy.meta?.description?.style,
                        ...removeUndefinedValues({
                          color: props.metaDescriptionColor,
                          fontSize: props.metaDescriptionFontSize,
                        }),
                      }}
                    >
                      {metaDescription}
                    </Typography.Paragraph>
                  ) : undefined
                }
              />
            )}
          </CardAntd>
        </ConfigProvider>
      </div>
    );
  }),
);
