# @togniz/editor-components

React canvas components and Craft.js selectors extracted from Togniz_FE. The
package has its own build, declarations, tests, and ESM/CommonJS entry points.
It does not import application routes, API hooks, Zustand stores, or Next.js.

## Install from GitHub

```sh
npm install git+https://github.com/longbui2k3/Togniz_Editor_Components.git
```

The package name remains `@togniz/editor-components`, so application imports stay
unchanged. Togniz_FE pins the Git URL to a commit to keep installations reproducible.
The `prepare` script builds the ESM and CommonJS output when npm installs from Git.
React, React DOM, Craft.js, Ant Design, and Emotion are peer dependencies shared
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
formats before running component rendering and Craft canvas integration tests.
Use `npm run dev` to watch ESM output during library development, or `npm pack`
to create an installable tarball.

After pushing a library change, update the frontend from its directory:

```sh
npm install --legacy-peer-deps --save-exact 'git+https://github.com/longbui2k3/Togniz_Editor_Components.git#<commit>'
npm run test:components
npm run build
```

Commit the frontend's `package.json` and `package-lock.json` together after the
update. The frontend installs the remote library and does not require a local
library checkout or workspace symlink.

## Rendering components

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
creates linked Craft nodes and must render inside a Craft editor.

## Canvas integration

```tsx
import { Editor, Element, Frame } from "@craftjs/core";
import { ButtonSelector, ContainerSelector } from "@togniz/editor-components";
import { resolver, selectors } from "@togniz/editor-components/resolver";

<Editor resolver={resolver}>
  <Frame>
    <Element is={ContainerSelector} canvas>
      <ButtonSelector content="Drag me" />
    </Element>
  </Frame>
</Editor>;
```

`resolver` retains the existing component and selector export names for loading
saved Craft canvases. `selectors` maps component keys such as `button`, `formItem`,
and `panel` to their Craft selector components. The default selector connects the
component DOM element to Craft's selection and drag connectors.

Togniz_FE supplies its existing selector through a provider:

```tsx
import { EditorComponentsProvider } from "@togniz/editor-components/editor";
import type { EditorSelectorProps } from "@togniz/editor-components/editor";

<EditorComponentsProvider selector={AppSelector}>
  <Editor resolver={resolver}>{/* canvas */}</Editor>
</EditorComponentsProvider>;
```

`AppSelector` receives `{ as: Component, props }` and forwards a DOM ref to
`Component`. The frontend adapter retains grid placement, resizing, prop expression
evaluation, shortcuts, context menus, and screenshot behavior. Providers belong
around every React root that renders selectors, including screenshot roots.
Inspector form controls remain in the frontend because they depend on its shared
UI, component models, and editor actions.

`@togniz/editor-components/styles` also exports the flat style prop type and helpers.
`@togniz/editor-components/icons` exports the shared icon map for inspector controls.
