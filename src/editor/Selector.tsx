"use client";

import { useNode } from "@craftjs/core";
import {
  createContext,
  useContext,
  type ComponentType,
  type ReactNode,
} from "react";

export interface EditorSelectorProps {
  as: ComponentType<any>;
  props: Record<string, any>;
}

const SelectorContext =
  createContext<ComponentType<EditorSelectorProps> | null>(null);

/** Supply host-specific resizing, prop evaluation, and editor actions. */
export function EditorComponentsProvider({
  selector,
  children,
}: {
  selector: ComponentType<EditorSelectorProps>;
  children: ReactNode;
}) {
  return (
    <SelectorContext.Provider value={selector}>
      {children}
    </SelectorContext.Provider>
  );
}

export function Selector(props: EditorSelectorProps) {
  const HostSelector = useContext(SelectorContext) ?? CraftSelector;
  return <HostSelector {...props} />;
}

/** Default Craft integration for consumers without a custom editor adapter. */
function CraftSelector({ as: Component, props }: EditorSelectorProps) {
  const {
    connectors: { connect, drag },
  } = useNode();

  return (
    <Component
      {...props}
      ref={(element: HTMLElement | null) => {
        if (element) connect(drag(element));
      }}
    />
  );
}
