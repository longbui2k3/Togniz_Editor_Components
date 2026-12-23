"use client";

import {
  createContext,
  useContext,
  type ComponentType,
  type ReactNode,
} from "react";

/** Structural props belong to component implementations, not editable models. */
export interface ComponentElementProps {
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
  const { isElement: _isElement, ...componentProps } = props;
  if (Renderer) return <Renderer as={Component} props={componentProps} />;
  const { elementId: _elementId, ...viewProps } = componentProps;
  return <Component {...viewProps} />;
}
