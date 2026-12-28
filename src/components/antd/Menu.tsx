/** @jsxImportSource @emotion/react */
"use client";
import { ConfigProvider, Menu as MenuAntd, type MenuProps } from "antd";
import { CSSProperties, forwardRef, memo } from "react";
import { ItemType } from "antd/es/menu/interface";
import { removeUndefinedValues } from "../../utils/removeUndefinedValues.js";
import {
  FlatStyleProps,
  FlatIcon,
  componentCss,
  flatStyles,
  legacyProps,
  nativeProps,
} from "../../styles/flatProps.js";

export interface FlatMenuItem extends FlatStyleProps {
  type?: "group" | "divider";
  label?: string;
  key?: string;
  disabled?: boolean;
  icon?: string;
  iconSize?: number;
  iconColor?: string;
  children?: FlatMenuItem[];
}
export interface MenuPropsExtended
  extends Omit<MenuProps, "style" | "items" | keyof FlatStyleProps>,
    FlatStyleProps {
  selectedKey?: string;
  items?: FlatMenuItem[];
  itemColor?: string;
  itemSelectedColor?: string;
  itemHoverColor?: string;
  horizontalItemSelectedColor?: string;
  horizontalItemHoverColor?: string;
}
function menuItems(items: FlatMenuItem[]): ItemType[] {
  return items.map((item) => {
    const legacy = legacyProps<{ style?: CSSProperties }>(item);
    return {
      ...nativeProps(item, ["children", "icon", "iconSize", "iconColor"]),
      icon: item.icon ? (
        <FlatIcon
          name={item.icon}
          size={item.iconSize}
          color={item.iconColor}
        />
      ) : undefined,
      children: item.children ? menuItems(item.children) : undefined,
      style: { ...legacy.style, ...flatStyles(item) },
    } as ItemType;
  });
}
const menuKeys = [
  "selectedKey",
  "items",
  "itemColor",
  "itemSelectedColor",
  "itemHoverColor",
  "horizontalItemSelectedColor",
  "horizontalItemHoverColor",
];
export const Menu = memo(
  forwardRef<HTMLUListElement, MenuPropsExtended>((props, ref) => (
    <ConfigProvider
      theme={{
        components: {
          Menu: removeUndefinedValues({
            itemColor: props.itemColor,
            itemSelectedColor: props.itemSelectedColor,
            itemHoverColor: props.itemHoverColor,
            horizontalItemSelectedColor: props.horizontalItemSelectedColor,
            horizontalItemHoverColor: props.horizontalItemHoverColor,
          }),
        },
      }}
    >
      <MenuAntd
        {...nativeProps(props, menuKeys)}
        selectedKeys={
          props.selectedKeys ??
          (props.selectedKey !== undefined
            ? props.selectedKey
              ? [props.selectedKey]
              : []
            : undefined)
        }
        onSelect={(info) => {
          props.onSelect?.(info);
          props.onPropsChange?.(
            props.multiple || props.selectedKeys !== undefined
              ? { selectedKeys: info.selectedKeys }
              : { selectedKey: info.key },
          );
        }}
        onDeselect={(info) => {
          props.onDeselect?.(info);
          props.onPropsChange?.(
            props.multiple || props.selectedKeys !== undefined
              ? { selectedKeys: info.selectedKeys }
              : { selectedKey: "" },
          );
        }}
        onOpenChange={(openKeys) => {
          props.onOpenChange?.(openKeys);
          props.onPropsChange?.({ openKeys });
        }}
        ref={(menuRef) => {
          const list = menuRef?.menu?.list;
          if (list && ref) {
            if (typeof ref === "function") ref(list);
            else ref.current = list;
          }
        }}
        defaultSelectedKeys={
          props.defaultSelectedKeys ??
          (props.selectedKey ? [props.selectedKey] : undefined)
        }
        mode={props.mode ?? "horizontal"}
        items={menuItems(props.items ?? [])}
        css={componentCss(props)}
      />
    </ConfigProvider>
  )),
);
