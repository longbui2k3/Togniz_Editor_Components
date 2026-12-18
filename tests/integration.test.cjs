const assert = require("node:assert/strict");
const { createRequire } = require("node:module");
const { test } = require("node:test");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { Editor, Frame, useEditor } = require("@craftjs/core");
const components = require("@togniz/editor-components");
const { resolver, selectors } = require("@togniz/editor-components/resolver");
const {
  EditorComponentsProvider,
} = require("@togniz/editor-components/editor");
const h = React.createElement;

function canvas() {
  return {
    ROOT: {
      type: { resolvedName: "ContainerSelector" },
      isCanvas: true,
      props: { id: "canvas" },
      displayName: "Container",
      custom: { key: "container" },
      hidden: false,
      nodes: ["button", "input"],
      linkedNodes: {},
    },
    button: {
      type: { resolvedName: "ButtonSelector" },
      isCanvas: false,
      props: { content: "Saved button", paddingTop: 0 },
      displayName: "Button",
      custom: { key: "button", displayName: "button1" },
      hidden: false,
      parent: "ROOT",
      nodes: [],
      linkedNodes: {},
    },
    input: {
      type: { resolvedName: "InputSelector" },
      isCanvas: false,
      props: { value: "Saved input" },
      displayName: "Input",
      custom: { key: "input", displayName: "input1" },
      hidden: false,
      parent: "ROOT",
      nodes: [],
      linkedNodes: {},
    },
  };
}

function renderCanvas({ adapter, update, data = canvas() } = {}) {
  let editorQuery;
  function Seed() {
    const { actions, query } = useEditor();
    // Initialize the real Craft store during SSR so Frame and its node providers
    // render saved nodes without relying on browser effects.
    actions.deserialize(data);
    update?.(actions, query);
    editorQuery = query;
    return h(Frame);
  }
  const editor = h(Editor, { resolver }, h(Seed));
  const html = renderToStaticMarkup(
    adapter
      ? h(EditorComponentsProvider, { selector: adapter }, editor)
      : editor,
  );
  return { html, saved: JSON.parse(editorQuery.serialize()) };
}

test("saved selector names deserialize and retain their props in a real Craft editor", () => {
  const { html, saved } = renderCanvas();
  assert.match(html, /Saved button/);
  assert.match(html, /value="Saved input"/);
  assert.equal(saved.button.type.resolvedName, "ButtonSelector");
  assert.equal(saved.input.type.resolvedName, "InputSelector");
  assert.deepEqual(saved.button.props, canvas().button.props);
  assert.deepEqual(saved.button.custom, canvas().button.custom);
  assert.equal(selectors.button, components.ButtonSelector);
  assert.equal(resolver.PanelSelector, selectors.panel);
  assert.equal(Object.keys(selectors).length, 27);
});

test("the host adapter receives updated component props without changing saved values", () => {
  const calls = [];
  function Adapter({ as: Component, props }) {
    calls.push({ Component, props });
    return h(Component, {
      ...props,
      ...(props.content ? { content: `Adapted ${props.content}` } : {}),
    });
  }
  const { html, saved } = renderCanvas({
    adapter: Adapter,
    update: (actions) =>
      actions.setProp("button", (props) => {
        props.content = "Updated button";
      }),
  });
  assert.match(html, /Adapted Updated button/);
  assert.match(html, /value="Saved input"/);
  assert.equal(saved.button.props.content, "Updated button");
  assert.ok(
    calls.some(
      (call) =>
        call.Component === components.Button &&
        call.props.content === "Updated button",
    ),
  );
  assert.ok(calls.some((call) => call.Component === components.Input));
});

test("library selectors support inserting, moving, and deleting canvas nodes", () => {
  const { html, saved } = renderCanvas({
    update: (actions, query) => {
      const tree = query
        .parseReactElement(
          h(components.ButtonSelector, { content: "Added button" }),
        )
        .toNodeTree();
      actions.addNodeTree(tree, "ROOT");
      actions.move(tree.rootNodeId, "ROOT", 0);
      actions.delete("button");
    },
  });
  const first = saved[saved.ROOT.nodes[0]];
  assert.equal(first.type.resolvedName, "ButtonSelector");
  assert.equal(first.props.content, "Added button");
  assert.equal(saved.button, undefined);
  assert.match(html, /Added button/);
  assert.doesNotMatch(html, /Saved button/);
});

test("splitter panels retain linked canvas nodes through the library resolver", () => {
  const data = canvas();
  data.ROOT.nodes = ["splitter"];
  delete data.button;
  delete data.input;
  data.splitter = {
    type: { resolvedName: "SplitterSelector" },
    isCanvas: false,
    props: { panels: [{ defaultSize: "40%" }, { defaultSize: "60%" }] },
    displayName: "Splitter",
    custom: { key: "splitter" },
    hidden: false,
    parent: "ROOT",
    nodes: [],
    linkedNodes: {},
  };
  const { saved } = renderCanvas({ data });
  assert.deepEqual(Object.keys(saved.splitter.linkedNodes), [
    "panel-1",
    "panel-2",
  ]);
  for (const id of Object.values(saved.splitter.linkedNodes)) {
    assert.equal(saved[id].type.resolvedName, "PanelSelector");
    assert.equal(saved[id].isCanvas, true);
  }
});

test("ESM and CommonJS exports work and share the consumer's React and Craft installations", async () => {
  const esm = await import("@togniz/editor-components");
  const esmEditor = await import("@togniz/editor-components/editor");
  const esmResolver = await import("@togniz/editor-components/resolver");
  assert.match(
    renderToStaticMarkup(h(esm.Button, { content: "ESM button" })),
    /ESM button/,
  );
  assert.equal(typeof esmEditor.EditorComponentsProvider, "function");
  assert.equal(esmResolver.selectors.input, esm.InputSelector);

  const fromLibrary = createRequire(
    require.resolve("@togniz/editor-components"),
  );
  for (const peer of ["react", "react-dom", "@craftjs/core", "@emotion/react"])
    assert.equal(fromLibrary.resolve(peer), require.resolve(peer), peer);
});
