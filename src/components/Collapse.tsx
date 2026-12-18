/** @jsxImportSource @emotion/react */
"use client";
import { UserComponent } from "@craftjs/core";
import { Collapse as CollapseAntd, CollapseProps } from "antd";
import { forwardRef, memo } from "react";
import { removeUndefinedValues } from "../utils/removeUndefinedValues.js";
import { Selector } from "../editor/Selector.js";
import {
  FlatStyleProps,
  componentCss,
  flatStyles,
  legacyProps,
  nativeProps,
} from "../styles/flatProps.js";

export interface CollapseItem extends FlatStyleProps {
  key: string | number;
  label?: string;
  content?: string;
  extra?: string;
  showArrow?: boolean;
  collapsible?: "header" | "icon" | "disabled";
  forceRender?: boolean;
}
export interface CollapsePropsExtended
  extends Omit<CollapseProps, "style" | "items" | keyof FlatStyleProps>,
    FlatStyleProps {
  items?: CollapseItem[];
}
export const CollapseSelector: UserComponent<CollapsePropsExtended> = (
  props,
) => <Selector as={Collapse} props={props} />;
export const Collapse = memo(
  forwardRef<HTMLDivElement, CollapsePropsExtended>((props, ref) => {
    const items: CollapseProps["items"] = props.items?.map((item) => {
      const legacy =
        legacyProps<NonNullable<CollapseProps["items"]>[number]>(item);
      return {
        ...nativeProps(item, ["content", "children"]),
        children: item.content ?? legacy.children,
        style: { ...legacy.style, ...flatStyles(item) },
        ...removeUndefinedValues({ key: item.key }),
      };
    });
    return (
      <CollapseAntd
        {...nativeProps(props, ["items"])}
        ref={ref}
        items={items}
        css={componentCss(props)}
      />
    );
  }),
);
