import * as AntIcons from "@ant-design/icons";
import { AntdIconProps } from "@ant-design/icons/lib/components/AntdIcon";
import { ForwardRefExoticComponent, RefAttributes } from "react";

export const getIconsMap = () => {
  const Icons: Record<string, React.ComponentType | Function> = AntIcons;

  const IconsMap = Object.keys(Icons).reduce(
    (
      acc: Record<
        string,
        ForwardRefExoticComponent<
          Omit<AntdIconProps, "ref"> & RefAttributes<HTMLSpanElement>
        >
      >,
      key,
    ) => {
      if (typeof Icons[key] !== "function") acc[key] = Icons[key];
      return acc;
    },
    {},
  );

  return IconsMap;
};
