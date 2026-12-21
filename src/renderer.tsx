"use client";

import {
  createContext,
  useContext,
  type ComponentType,
  type ReactNode,
} from "react";

/** Structural props belong to component implementations, not editable models. */
export interface ComponentElementProps {
  isElement?: boolean;
  elementId?: string;
}

export interface ComponentRenderProps {
  as: ComponentType<any>;
  props: Record<string, any> & ComponentElementProps;
}

const RendererContext =
  createContext<ComponentType<ComponentRenderProps> | null>(null);

export function ComponentRendererProvider({
  renderer,
  children,
}: {
  renderer: ComponentType<ComponentRenderProps>;
  children: ReactNode;
}) {
  return (
    <RendererContext.Provider value={renderer}>
      {children}
    </RendererContext.Provider>
  );
}

/** Render normally outside an editor; a host can interpret structural props. */
export function RenderComponent({
  as: Component,
  props,
}: ComponentRenderProps) {
  const Renderer = useContext(RendererContext);
  if (Renderer) return <Renderer as={Component} props={props} />;
  const { isElement: _isElement, elementId: _elementId, ...viewProps } = props;
  return <Component {...viewProps} />;
}
