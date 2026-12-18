/** @jsxImportSource @emotion/react */
"use client";
import { UserComponent } from "@craftjs/core";
import { ConfigProvider, Select as SelectAntd, type SelectProps } from "antd";
import { CSSProperties, forwardRef, memo } from "react";
import { removeUndefinedValues } from "../utils/removeUndefinedValues.js";
import { Selector } from "../editor/Selector.js";
import {
  FlatStyleProps,
  componentCss,
  flatStyles,
  legacyProps,
  nativeProps,
} from "../styles/flatProps.js";

export interface FlatOption {
  label: string;
  value: string | number;
  disabled?: boolean;
}
export interface SelectPropsExtended
  extends Omit<
      SelectProps,
      "style" | "styles" | "options" | keyof FlatStyleProps
    >,
    FlatStyleProps {
  options?: FlatOption[];
  selectorBg?: string;
  colorBorder?: string;
  popupBackgroundColor?: string;
  popupTextColor?: string;
  popupBorderRadius?: number;
  popupPadding?: number;
}
export const SelectSelector: UserComponent<SelectPropsExtended> = (props) => (
  <Selector as={Select} props={props} />
);
export const Select = memo(
  forwardRef<HTMLElement, SelectPropsExtended>((props, ref) => {
    const legacy = legacyProps<{
      rootStyle?: CSSProperties;
      popupStyle?: CSSProperties;
    }>(props);
    return (
      <ConfigProvider
        theme={{
          components: {
            Select: removeUndefinedValues({
              selectorBg: props.selectorBg ?? props.backgroundColor,
              colorBorder: props.colorBorder ?? props.borderColor,
            }),
          },
        }}
      >
        <SelectAntd
          {...nativeProps(props, [
            "rootStyle",
            "popupStyle",
            "selectorBg",
            "colorBorder",
            "popupBackgroundColor",
            "popupTextColor",
            "popupBorderRadius",
            "popupPadding",
          ])}
          ref={(selectRef) => {
            const element = selectRef?.nativeElement;
            if (element && ref) {
              if (typeof ref === "function") ref(element);
              else ref.current = element;
            }
          }}
          css={componentCss(props)}
          styles={{
            root: {
              width: props.width,
              height: props.height,
              ...legacy.rootStyle,
              ...flatStyles(props),
            },
            popup: {
              root: {
                ...legacy.popupStyle,
                ...removeUndefinedValues({
                  backgroundColor: props.popupBackgroundColor,
                  color: props.popupTextColor,
                  borderRadius: props.popupBorderRadius,
                  padding: props.popupPadding,
                }),
              },
            },
          }}
        />
      </ConfigProvider>
    );
  }),
);
