const assert = require("node:assert/strict");
const { createRequire } = require("node:module");
const { test } = require("node:test");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const packageExports = require("@togniz/editor-components");
const { componentFolders, ...components } = packageExports;
const {
  ComponentRendererProvider,
  RenderComponent,
} = require("@togniz/editor-components/renderer");
const h = React.createElement;

test("plain components render without a Craft editor or selector provider", () => {
  const html = renderToStaticMarkup(
    h(
      components.Container,
      {},
      h(components.Button, { content: "Plain button" }),
      h(components.Checkbox, { label: "Plain checkbox" }),
    ),
  );
  assert.match(html, /Plain button/);
  assert.match(html, /Plain checkbox/);
  assert.equal(components.ButtonSelector, undefined);
  assert.equal(components.CheckboxSelector, undefined);
});

test("inputs support standalone initial values without leaking value callbacks to the DOM", () => {
  const html = renderToStaticMarkup(
    h(components.Input, {
      defaultValue: "Standalone input",
      onValueChange() {},
    }),
  );
  assert.match(html, /value="Standalone input"/);
  assert.doesNotMatch(html, /onValueChange/);
});

test("the interaction contract stays out of native DOM attributes for all components", () => {
  for (const Component of Object.values(components)) {
    const html = renderToStaticMarkup(h(Component, { onPropsChange() {} }));
    assert.doesNotMatch(html, /onPropsChange/);
  }
});

test("UI controls normalize native events while preserving the caller's handlers", () => {
  const patches = [];
  const nativeEvents = [];
  const props = {
    onPropsChange: (patch) => patches.push(patch),
    onChange: (...args) => nativeEvents.push(args),
  };
  const checkbox = components.Checkbox.type.render(props, null);
  const checkboxEvent = { target: { checked: true } };
  checkbox.props.onChange(checkboxEvent);
  const select = components.Select.type.render(props, null).props.children;
  const option = { value: "one", label: "One" };
  select.props.onChange(["one"], [option]);
  const rate = components.Rate.type.render(props, null).props.children;
  rate.props.onChange(3);
  const collapse = components.Collapse.type.render(props, null);
  collapse.props.onChange(["panel"]);
  assert.deepEqual(patches, [
    { checked: true },
    { value: ["one"] },
    { value: 3 },
    { activeKey: ["panel"] },
  ]);
  assert.deepEqual(nativeEvents, [
    [checkboxEvent],
    [["one"], [option]],
    [3],
    [["panel"]],
  ]);
});

test("menu selection is controlled by selectedKey and emits the same editable prop", () => {
  const patches = [];
  const tree = components.Menu.type.render(
    {
      selectedKey: "first",
      onPropsChange: (patch) => patches.push(patch),
    },
    null,
  ).props.children;
  assert.deepEqual(tree.props.selectedKeys, ["first"]);
  tree.props.onSelect({ key: "second", selectedKeys: ["second"] });
  tree.props.onOpenChange(["group"]);
  assert.deepEqual(patches, [
    { selectedKey: "second" },
    { openKeys: ["group"] },
  ]);
  const updated = components.Menu.type.render({ selectedKey: "second" }, null)
    .props.children;
  assert.deepEqual(updated.props.selectedKeys, ["second"]);
});

test("splitter resize emits panel sizes while preserving panel content and constraints", () => {
  const panels = [
    { min: 10, size: 40, children: "Left" },
    { resizable: false, size: 60, children: "Right" },
  ];
  let patch;
  let nativeSizes;
  const tree = components.Splitter.type.render(
    {
      panels,
      onResize: (sizes) => {
        nativeSizes = sizes;
      },
      onPropsChange: (changes) => {
        patch = changes;
      },
    },
    null,
  ).props.children;
  tree.props.onResize([30, 70]);
  assert.deepEqual(nativeSizes, [30, 70]);
  assert.deepEqual(patch, {
    panels: [
      { min: 10, size: 30, children: "Left" },
      { resizable: false, size: 70, children: "Right" },
    ],
  });
  assert.equal(
    panels[0].size,
    40,
    "UI events must not mutate the incoming props",
  );
});

test("splitters render ordinary panels without requiring editor context", () => {
  const html = renderToStaticMarkup(
    h(components.Splitter, {
      panels: [
        { defaultSize: "40%", children: "Left content" },
        { defaultSize: "60%", children: "Right content" },
      ],
    }),
  );
  assert.match(html, /Left content/);
  assert.match(html, /Right content/);
});

test("the shared renderer receives the linked element ID for nested components", () => {
  const calls = [];
  function Renderer({ as: Component, props }) {
    calls.push(props);
    return h(Component, { ...props, "data-host-panel": props.elementId });
  }
  const html = renderToStaticMarkup(
    h(
      ComponentRendererProvider,
      { renderer: Renderer },
      h(components.Splitter, {
        panels: [
          {
            defaultSize: "40%",
            min: 0,
            isElement: false,
            backgroundColor: "red",
            children: "Host panel",
          },
        ],
      }),
    ),
  );
  assert.equal(calls.length, 1);
  assert.equal(calls[0].isElement, undefined);
  assert.equal(calls[0].elementId, "panel-1");
  assert.equal(calls[0].defaultSize, undefined);
  assert.equal(calls[0].min, undefined);
  assert.equal(calls[0].backgroundColor, "red");
  assert.match(html, /data-host-panel="panel-1"/);
  assert.match(html, /Host panel/);
  assert.doesNotMatch(html, /isElement=|elementId=/);
});

test("the standalone renderer removes structural props before rendering plain UI", () => {
  function Custom({ children, ...props }) {
    return h("div", props, children);
  }
  const html = renderToStaticMarkup(
    h(RenderComponent, {
      as: Custom,
      props: { isElement: true, elementId: "internal", children: "Plain UI" },
    }),
  );
  assert.match(html, /Plain UI/);
  assert.doesNotMatch(html, /isElement|elementId|internal/);
});

test("ESM and CommonJS exports share the consumer's React and UI dependencies", async () => {
  const esm = await import("@togniz/editor-components");
  assert.match(
    renderToStaticMarkup(h(esm.Button, { content: "ESM button" })),
    /ESM button/,
  );
  assert.deepEqual(Object.keys(esm).sort(), Object.keys(packageExports).sort());
  assert.equal(esm.componentFolders.antd.Button, esm.Button);
  assert.equal(esm.componentFolders.base.Container, esm.Container);
  assert.equal(componentFolders.antd.Button, components.Button);
  assert.equal(componentFolders.base.Container, components.Container);
  const fromLibrary = createRequire(
    require.resolve("@togniz/editor-components"),
  );
  for (const peer of ["react", "react-dom", "@emotion/react", "antd"])
    assert.equal(fromLibrary.resolve(peer), require.resolve(peer), peer);
});
