# @togniz/editor-components

Reusable React UI components extracted from Togniz_FE. The
package has its own build, declarations, tests, and ESM/CommonJS entry points.
It does not import application routes, API hooks, Zustand stores, or Next.js.

## Install from GitHub

```sh
npm install git+https://github.com/longbui2k3/Togniz_Editor_Components.git
```

The package name remains `@togniz/editor-components`, so application imports stay
unchanged. Togniz_FE pins the Git URL to a commit to keep installations reproducible.
The `prepare` script builds the ESM and CommonJS output when npm installs from Git.
React, React DOM, Ant Design, and Emotion are peer dependencies shared
with the consuming application.

## Library development

The library repository lives at `Togniz_Packages/editor-components`, alongside
`Togniz_FE` in the development workspace.

```sh
git clone https://github.com/longbui2k3/Togniz_Editor_Components.git
cd Togniz_Editor_Components
npm ci
npm test
npm run typecheck
```

`npm ci` builds the library through `prepare`. `npm test` builds both module
formats before running standalone component rendering and host integration tests.
Use `npm run dev` to watch ESM output during library development, or `npm pack`
to create an installable tarball.

Togniz_FE currently consumes this workspace checkout through a local file dependency.
After changing this package, build and refresh the frontend's installed snapshot:

```sh
# In Togniz_Packages/editor-components
npm run build
# In Togniz_FE
npm install ../Togniz_Packages/editor-components --install-links --legacy-peer-deps
npm run test:components
npm run build
```

If npm retains an older copy at the same package version, remove only
`Togniz_FE/node_modules/@togniz/editor-components` and rerun the install.

The frontend's `install-links=true` setting installs a package copy rather than a
symlink. React and other peers resolve from the frontend, avoiding duplicate hook
runtimes. A matching published Git commit can replace the local dependency for a
standalone frontend checkout; keep package.json and lockfiles synchronized.

## Rendering components

The Ant Design components and icon live in `src/components/antd`. Native
building blocks such as `Container` live in `src/components/base`. Import
`componentFolders` to access the groups by name, such as
`componentFolders.antd.Button`. Each folder can export a component with the
same name as a component in another folder. The package root also provides
the original flat exports for existing imports.

```tsx
import { Button, Card, Text } from "@togniz/editor-components";

<Card titleText="Example">
  <Text text="Reusable canvas components" />
  <Button content="Continue" textColor="#ffffff" />
</Card>;
```

The package includes Button, Input, Container, Select, Checkbox, Collapse, Layout,
Header, Content, Footer, CustomIcon, Divider, Splitter, Panel, Text, Title, Link,
Paragraph, Card, Carousel, Form, FormItem, Image, Row, Col, Menu, and Rate. Their
existing scalar props and legacy saved prop formats are preserved. Splitter
renders ordinary panels outside an editor. Its panel implementation uses the
shared renderer with a stable `elementId` for each panel. Hosts can interpret
these IDs without adding Craft to the UI package.

## Two-way interaction

Every component accepts optional `onPropsChange(patch)` notifications. A patch
replaces named public props; an `undefined` entry removes a prop. Native library
events retain their signatures and still call the caller's handlers. The UI
package never imports Craft.

| Component | Interactive props |
| --- | --- |
| Input | `value` (300 ms trailing debounce) |
| Checkbox | `checked` |
| Select, Rate | `value` |
| Collapse | `activeKey` |
| Menu | `selectedKey` (single), `selectedKeys` (array/multiple), `openKeys` |
| Form | `values` (current data; `initialValuesJson` remains initial data) |
| Splitter | `panels` with updated `size` values |

The host sends updated props back to the component. Controlled values reflect
inspector edits, undo/redo, and remote changes. Menu's `selectedKey` is controlled,
so later editor changes update its selection. Form's optional `values` is applied
to its Ant Design form instance without emitting another change notification.

In Togniz_FE, one `createInteractionAdapter` handles every registered component.
It supplies the callback in Interact/app mode, excludes screenshot rendering, and
writes data patches through Craft's `setProp`. These are document updates and use
the existing serialization and save/sync pipeline. Callbacks are runtime props and
are never stored. Internal element flags cannot be changed through this callback.
Inspector updates flow back through the same node props; newer external changes
cancel pending edits of the same prop.

To support a new UI component, normalize its library event inside its UI wrapper:

```tsx
function Counter({ count = 0, onPropsChange }: {
  count?: number;
  onPropsChange?: (patch: Record<string, unknown>) => void;
}) {
  return <button onClick={() => onPropsChange?.({ count: count + 1 })}>{count}</button>;
}
```

Register it normally in the frontend registry; no event mapping or special adapter
is needed in FE. The host owns the controlled value. UI implementations needing
buffered local state can use `useInteractiveProp` from
`@togniz/editor-components/interaction`; ordinary native controls can retain their
library's controlled/uncontrolled behavior. `nativeProps` strips `onPropsChange`
before forwarding props to DOM elements.

## Input value handling

`Input` owns its local editing state and follows external `value` updates. Its
standard `onChange` event fires immediately. The optional `onValueChange(value)`
callback fires 300 ms after typing stops; pending callbacks are canceled on unmount
or when a different external value replaces the typed text. `defaultValue` is
supported for standalone inputs. Without either notification callback, standard controlled
`value`/`onChange` behavior is retained. The callback never becomes a DOM attribute.

The frontend adapter supplies `onPropsChange`, which uses the same buffering.
The existing `onValueChange` API remains supported for standalone consumers. UI
state and timing are independent of Craft. Switching out of Interact mode cancels
a pending host notification.

## Canvas integration in Togniz_FE

Craft integration is owned by the frontend:

- `src/components/editor-components/common/createSelectors.tsx` implements the
  common wrapper formula and preserves names such as `ButtonSelector`.
- `src/components/editor-components/createEditorComponents.tsx` registers
  implementations from `componentFolders`. The frontend matches a component
  record's folder ID to the library folder name, such as `antd` or `base`.
- `src/components/editor-components/resolver.ts` creates one shared selector and
  resolver registry for the editor, app view, toolbox, and screenshot roots.
- `common/createInteractionAdapter.tsx` connects every component's prop patches
  to Craft node updates. Local editing state, prop synchronization, and debounce
  belong to the UI package.
- The frontend's `common/Selector.tsx` retains resizing, prop evaluation, selection,
  shortcuts, and drag/drop behavior.

```tsx
// Inside Togniz_FE
import { Editor, Element, Frame } from "@craftjs/core";
import { resolver, selectors } from "@/components/editor-components/resolver";

<Editor resolver={resolver}>
  <Frame>
    <Element is={selectors.container} canvas>
      <selectors.button content="Drag me" />
    </Element>
  </Frame>
</Editor>;
```

Nested components use the same declarative rendering mechanism:

```tsx
import { RenderComponent } from "@togniz/editor-components/renderer";

<RenderComponent
  as={Panel}
  props={{
    ...panelProps,
    elementId: "panel-1",
  }}
/>;
```

The common frontend factory creates a linked `<Element canvas>` when the
component has a registered selector and an `elementId`. It otherwise renders
ordinary UI, as does the UI package when no host renderer exists. The renderer
keeps `elementId` and the legacy `isElement` prop out of native DOM attributes.

Inspector model fields, property forms, and the editable JSON view hide these
internal props. Form and JSON writes preserve existing internal values. Splitter
assigns stable IDs to its panels so saved `panel-1` and `panel-2` linked nodes
keep their identity.

The package no longer exports per-component `*Selector` wrappers or the `/editor`
and `/resolver` entry points. No selector provider is needed. Existing saved Craft
component names remain supported by the frontend resolver.

To add a component, export it from the implementation folder's `index.ts`.
Create a matching record in the frontend library under the corresponding folder.
The common factory generates a selector such as `antd/ButtonSelector` from the
folder and component key. The record supplies its editable model, layout, and
defaults.

`@togniz/editor-components/styles` also exports the flat style prop type and helpers.
`@togniz/editor-components/icons` exports the shared icon map for inspector controls.
