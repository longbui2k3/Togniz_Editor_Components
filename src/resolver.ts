"use client";

import type { UserComponent } from "@craftjs/core";
import * as UIResolver from "./index.js";

export const selectors: Record<string, UserComponent> = {
  container: UIResolver.ContainerSelector,
  button: UIResolver.ButtonSelector,
  card: UIResolver.CardSelector,
  image: UIResolver.ImageSelector,
  input: UIResolver.InputSelector,
  select: UIResolver.SelectSelector,
  checkbox: UIResolver.CheckboxSelector,

  form: UIResolver.FormSelector,
  formItem: UIResolver.FormItemSelector,

  collapse: UIResolver.CollapseSelector,
  carousel: UIResolver.CarouselSelector,

  layout: UIResolver.LayoutSelector,
  header: UIResolver.HeaderSelector,
  content: UIResolver.ContentSelector,
  footer: UIResolver.FooterSelector,

  icon: UIResolver.IconSelector,
  divider: UIResolver.DividerSelector,
  splitter: UIResolver.SplitterSelector,
  panel: UIResolver.PanelSelector,

  text: UIResolver.TextSelector,
  title: UIResolver.TitleSelector,
  link: UIResolver.LinkSelector,
  paragraph: UIResolver.ParagraphSelector,

  row: UIResolver.RowSelector,
  col: UIResolver.ColSelector,

  menu: UIResolver.MenuSelector,
  rate: UIResolver.RateSelector,
};

export const resolver: Record<string, UserComponent<any>> = { ...UIResolver };
