/** @jsxImportSource @emotion/react */
"use client";
import { IconBaseProps } from "@ant-design/icons/lib/components/Icon";
import { UserComponent } from "@craftjs/core";
import { forwardRef, memo } from "react";
import { getIconsMap } from "../icons/getIconsMap.js";
import { Selector } from "../editor/Selector.js";
import {
  FlatStyleProps,
  componentCss,
  nativeProps,
  legacyProps,
} from "../styles/flatProps.js";

export interface IconSelectorProps
  extends Omit<IconBaseProps, "style" | keyof FlatStyleProps>,
    FlatStyleProps {
  component?: string;
  twoTonePrimaryColor?: string;
  twoToneSecondaryColor?: string;
}
export const IconSelector: UserComponent<IconSelectorProps> = (props) => (
  <Selector as={CustomIcon} props={props} />
);
export const CustomIcon = memo(
  forwardRef<HTMLSpanElement, IconSelectorProps>((props, ref) => {
    const icons = getIconsMap();
    const name = props.component || "CloseOutlined";
    const ComponentIcon = Object.hasOwn(icons, name) ? icons[name] : undefined;
    const legacy = legacyProps<{ twoToneColor?: string | [string, string] }>(
      props,
    );
    const twoToneColor = props.twoTonePrimaryColor
      ? props.twoToneSecondaryColor
        ? ([props.twoTonePrimaryColor, props.twoToneSecondaryColor] as [
            string,
            string,
          ])
        : props.twoTonePrimaryColor
      : legacy.twoToneColor;
    if (!ComponentIcon || !("$$typeof" in ComponentIcon)) return null;
    return (
      <ComponentIcon
        {...nativeProps(props, [
          "component",
          "twoTonePrimaryColor",
          "twoToneSecondaryColor",
          "twoToneColor",
        ])}
        ref={ref}
        twoToneColor={twoToneColor}
        css={componentCss(props)}
      />
    );
  }),
);
