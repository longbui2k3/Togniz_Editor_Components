/** @jsxImportSource @emotion/react */
"use client";
import { Element, UserComponent } from "@craftjs/core";
import { Splitter as SplitterAntd, SplitterProps } from "antd";
import { PanelProps } from "antd/es/splitter/interface";
import { HTMLAttributes, forwardRef, memo } from "react";
import { Selector } from "../editor/Selector.js";
import {
  FlatStyleProps,
  componentCss,
  nativeProps,
} from "../styles/flatProps.js";

export interface PanelPropsExtended
  extends Omit<PanelProps, "style" | "collapsible" | keyof FlatStyleProps>,
    FlatStyleProps {
  collapsible?: boolean;
}
export interface SplitterPropsExtended
  extends Omit<SplitterProps, "style" | keyof FlatStyleProps>,
    FlatStyleProps {
  panels?: PanelPropsExtended[];
}
export interface PanelCanvasProps
  extends Omit<
      HTMLAttributes<HTMLDivElement>,
      "style" | "is" | keyof FlatStyleProps
    >,
    FlatStyleProps {}
const panelSizingKeys = [
  "defaultSize",
  "size",
  "min",
  "max",
  "collapsible",
  "resizable",
];
export const SplitterSelector: UserComponent<SplitterPropsExtended> = (
  props,
) => <Selector as={Splitter} props={props} />;
export const PanelSelector: UserComponent<PanelCanvasProps> = (props) => (
  <Selector as={Panel} props={props} />
);
export const Panel = memo(
  forwardRef<HTMLDivElement, PanelCanvasProps>((props, ref) => (
    <div
      {...nativeProps(props, panelSizingKeys)}
      ref={ref}
      css={componentCss(props)}
    >
      {props.children}
    </div>
  )),
);
export const Splitter = memo(
  forwardRef<HTMLDivElement, SplitterPropsExtended>((props, ref) => (
    <div ref={ref} css={componentCss(props)}>
      <SplitterAntd
        {...nativeProps(props, ["panels"])}
        style={{ width: "100%", height: "100%" }}
      >
        {(props.panels ?? []).map((panel, index) => (
          <SplitterAntd.Panel
            key={index}
            defaultSize={panel.defaultSize}
            size={panel.size}
            min={panel.min}
            max={panel.max}
            resizable={panel.resizable}
            collapsible={panel.collapsible}
            style={{ overflow: "hidden" }}
          >
            <Element
              canvas
              id={`panel-${index + 1}`}
              is={PanelSelector}
              {...Object.fromEntries(
                Object.entries(panel).filter(
                  ([key]) => !panelSizingKeys.includes(key),
                ),
              )}
            />
          </SplitterAntd.Panel>
        ))}
      </SplitterAntd>
    </div>
  )),
);
