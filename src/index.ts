"use client";

import * as antd from "./components/antd/index.js";
import * as base from "./components/base/index.js";

export type {
  ComponentPropsPatch,
  ComponentInteractionProps,
} from "./interaction.js";

export const componentFolders = { antd, base };

// Keep the original flat imports available to existing consumers.
export * from "./components/base/Container.js";

export * from "./components/antd/Button.js";
export * from "./components/antd/Card.js";
export * from "./components/antd/Carousel.js";
export * from "./components/antd/Checkbox.js";
export * from "./components/antd/Collapse.js";
export * from "./components/antd/Divider.js";
export * from "./components/antd/Form.js";
export * from "./components/antd/Grid.js";
export * from "./components/antd/Icon.js";
export * from "./components/antd/Image.js";
export * from "./components/antd/Input.js";
export * from "./components/antd/Layout.js";
export * from "./components/antd/Menu.js";
export * from "./components/antd/Rate.js";
export * from "./components/antd/Select.js";
export * from "./components/antd/Splitter.js";
export * from "./components/antd/Typography.js";
