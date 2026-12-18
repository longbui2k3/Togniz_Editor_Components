const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const assert = require("node:assert/strict");
// Render real React/Ant Design components; isolate Craft canvas connectors and linked nodes.
const root = path.resolve(__dirname, "..");
const requireFromProject = Module.createRequire(
  path.join(root, "package.json"),
);
const React = requireFromProject("react");
const { renderToStaticMarkup } = requireFromProject("react-dom/server");
const cache = new Map();
const warnings = [];
const originalError = console.error;
console.error = (...args) => warnings.push(args.map(String).join(" "));

function load(file) {
  const filename = path.resolve(root, file);
  if (cache.has(filename)) return cache.get(filename).exports;
  const mod = new Module(filename, module);
  mod.filename = filename;
  mod.paths = Module._nodeModulePaths(root);
  cache.set(filename, mod);
  mod.require = (id) => {
    if (id === "../editor/Selector.js")
      return { Selector: ({ as, props }) => React.createElement(as, props) };
    if (id === "@craftjs/core")
      return {
        ...requireFromProject(id),
        Element: ({ is, canvas, id, ...props }) =>
          React.createElement(is, { ...props, "data-panel-id": id }),
      };
    if (id.startsWith(".")) {
      const candidate = path.resolve(path.dirname(filename), id);
      if (fs.existsSync(candidate)) return load(candidate);
    }
    return requireFromProject(id);
  };
  mod._compile(fs.readFileSync(filename, "utf8"), filename);
  return mod.exports;
}
const dir = "dist-cjs/components/";
const component = (file, name) => load(dir + file + ".js")[name];
const render = (Component, props = {}) =>
  renderToStaticMarkup(React.createElement(Component, props));
const includes = (html, ...pieces) =>
  pieces.forEach((piece) =>
    assert.ok(
      html.includes(piece),
      "Missing: " + piece + "\n" + html.slice(0, 700),
    ),
  );
const h = React.createElement;
const all = {
  Button: component("Button", "Button"),
  Card: component("Card", "Card"),
  Carousel: component("Carousel", "Carousel"),
  Checkbox: component("Checkbox", "Checkbox"),
  Collapse: component("Collapse", "Collapse"),
  Container: component("Container", "Container"),
  Divider: component("Divider", "Divider"),
  Form: component("Form", "Form"),
  FormItem: component("Form", "FormItem"),
  Row: component("Grid", "Row"),
  Col: component("Grid", "Col"),
  CustomIcon: component("Icon", "CustomIcon"),
  Image: component("Image", "Image"),
  Input: component("Input", "Input"),
  Layout: component("Layout", "Layout"),
  Header: component("Layout", "Header"),
  Content: component("Layout", "Content"),
  Footer: component("Layout", "Footer"),
  Menu: component("Menu", "Menu"),
  Rate: component("Rate", "Rate"),
  Select: component("Select", "Select"),
  Splitter: component("Splitter", "Splitter"),
  Panel: component("Splitter", "Panel"),
  Text: component("Typography", "Text"),
  Title: component("Typography", "Title"),
  Link: component("Typography", "Link"),
  Paragraph: component("Typography", "Paragraph"),
};
for (const [name, Component] of Object.entries(all)) {
  const props = {
    paddingTop: 0,
    textColor: "#123456",
    widthGrid: 5,
    heightMode: "fixed",
    gridMode: "fixed",
    responsiveBehavior: "scale",
  };
  if (name === "Carousel")
    props.children = [
      h("div", { key: "1" }, "Slide one"),
      h("div", { key: "2" }, "Slide two"),
    ];
  if (name === "Splitter")
    props.panels = [
      { defaultSize: "50%", backgroundColor: "#abcdef" },
      { defaultSize: "50%" },
    ];
  const html = render(Component, props);
  includes(html, "color:#123456", "padding-top:0");
  assert.ok(
    !/\s(?:textColor|paddingTop|widthGrid|heightMode|gridMode|responsiveBehavior)=/i.test(
      html,
    ),
    name + ": custom props leaked into DOM",
  );
}

let html = render(all.Card, {
  titleText: "Flat title",
  titleLevel: 3,
  titleColor: "#aabbcc",
  coverSrc: "/cover.png",
  coverAlt: "Cover",
  coverHeight: 90,
  coverObjectFit: "cover",
  metaTitle: "Flat meta",
  metaDescription: "Flat description",
  metaTitleFontSize: 17,
  bodyPadding: 0,
});
includes(
  html,
  "Flat title",
  "<h3",
  "color:#aabbcc",
  'alt="Cover"',
  "height:90px",
  "object-fit:cover",
  "Flat meta",
  "Flat description",
  "font-size:17px",
);
html = render(all.Card, {
  title: { content: "Old title", level: "4", style: { color: "red" } },
  cover: { src: "/old.png" },
  meta: { description: { content: "Old description" } },
  style: { paddingLeft: 8 },
  titleText: "New title",
  paddingLeft: 0,
});
includes(
  html,
  "New title",
  "<h4",
  "color:red",
  "Old description",
  "padding-left:0",
  "/old.png",
);
assert.ok(!html.includes("Old title"));
html = render(all.Card, {
  title: { content: "Old title" },
  titleText: "",
  cover: { src: "/old.png" },
  coverSrc: "",
});
assert.ok(!html.includes("Old title") && !html.includes("/old.png"));

html = render(all.Input, {
  prefixIcon: "CheckOutlined",
  prefixIconSize: 19,
  prefixIconColor: "red",
  suffixIcon: "CloseOutlined",
  value: 0,
  readOnly: true,
});
includes(
  html,
  "font-size:19px",
  "color:red",
  'aria-label="check"',
  'aria-label="close"',
  'value="0"',
);
html = render(all.Input, {
  prefix: { component: "CheckOutlined", style: { color: "green" } },
  suffix: { component: "CloseOutlined" },
});
includes(html, "color:green", 'aria-label="check"', 'aria-label="close"');
assert.ok(
  !render(all.Input, {
    prefix: { component: "CheckOutlined" },
    prefixIcon: "",
  }).includes("ant-input-prefix"),
);
assert.equal(render(all.CustomIcon, { component: "UnknownIcon" }), "");
html = render(all.CustomIcon, {
  component: "CheckCircleTwoTone",
  twoTonePrimaryColor: "#ff0000",
  twoToneSecondaryColor: "#00ff00",
});
includes(html, "#ff0000", "#00ff00");

html = render(all.Menu, {
  mode: "inline",
  items: [
    {
      key: "parent",
      label: "Parent",
      children: [
        {
          key: "child",
          label: "Child",
          icon: "CheckOutlined",
          iconSize: 15,
          iconColor: "red",
        },
      ],
    },
  ],
  defaultOpenKeys: ["parent"],
});
includes(
  html,
  "Parent",
  "Child",
  'aria-label="check"',
  "font-size:15px",
  "color:red",
);
html = render(all.Menu, {
  items: [
    {
      key: "a",
      label: "Legacy",
      icon: { component: "CheckOutlined", style: { color: "green" } },
      style: { fontSize: 13 },
    },
  ],
});
includes(html, "Legacy", "color:green", "font-size:13px");

html = render(all.Collapse, {
  defaultActiveKey: ["a"],
  items: [
    {
      key: "a",
      label: "Panel",
      content: "Flat body",
      textColor: "red",
      paddingTop: 0,
    },
    { key: "b", label: "Old", children: "Legacy body" },
  ],
});
includes(html, "Flat body", "color:red", "padding-top:0");
html = render(all.Collapse, {
  defaultActiveKey: ["b"],
  items: [
    {
      key: "b",
      label: "Old",
      children: "Legacy body",
      style: { color: "blue" },
    },
  ],
});
includes(html, "Legacy body", "color:blue");

html = render(all.Form, {
  labelSpan: 6,
  wrapperSpan: 18,
  initialValuesJson: '{"field":"initial"}',
  children: h(all.FormItem, {
    name: "field",
    labelText: "Flat label",
    labelColor: "red",
    children: h("input"),
  }),
});
includes(
  html,
  "ant-col-6",
  "ant-col-18",
  "Flat label",
  "color:red",
  'value="initial"',
);
html = render(all.Form, {
  initialValues: { field: "legacy" },
  initialValuesJson: "{invalid",
  children: h(all.FormItem, {
    name: "field",
    label: { content: "Legacy label" },
    children: h("input"),
  }),
});
includes(html, "Legacy label", 'value="legacy"');
html = render(all.Form, {
  children: h(all.FormItem, {
    name: "field",
    initialValueJson: "0",
    children: h("input"),
  }),
});
includes(html, 'value="0"');

html = render(all.Row, {
  gutterHorizontal: 0,
  gutterVertical: 12,
  gutter: [24, 24],
  children: h(all.Col, { xs: 12, md: 6, children: "Column" }),
});
includes(html, "row-gap:12px", "ant-col-xs-12", "ant-col-md-6", "Column");
html = render(all.Panel, {
  backgroundColor: "#abcdef",
  paddingLeft: 0,
  style: { paddingLeft: 10 },
  children: "Linked children",
});
includes(html, "background-color:#abcdef", "padding-left:0", "Linked children");

// Inspect Ant Design props at the wrapper boundary for portal-only and editor-only state.
const selectTree = all.Select.type.render(
  {
    popupBackgroundColor: "#aabbcc",
    popupPadding: 0,
    rootStyle: { paddingLeft: 7 },
    popupStyle: { padding: 9 },
    paddingLeft: 0,
  },
  null,
);
assert.equal(selectTree.props.children.props.styles.popup.root.padding, 0);
assert.equal(
  selectTree.props.children.props.styles.popup.root.backgroundColor,
  "#aabbcc",
);
assert.equal(selectTree.props.children.props.styles.root.paddingLeft, 0);
const splitter = all.Splitter.type.render(
  {
    panels: [
      { defaultSize: "40%", min: 0, resizable: false, backgroundColor: "red" },
    ],
  },
  null,
);
const panel = splitter.props.children.props.children[0];
assert.equal(panel.props.defaultSize, "40%");
assert.equal(panel.props.resizable, false);
assert.equal(panel.props.children.props.id, "panel-1");
assert.equal(panel.props.children.props.backgroundColor, "red");
assert.equal(panel.props.children.props.defaultSize, undefined);
const carousel = all.Carousel.type.render(
  { infinite: true, children: [h("div", { key: 1 }, "Slide")] },
  null,
);
assert.equal(carousel.props.children.props.infinite, false);
assert.equal(carousel.props.style.overflow, "hidden");

console.error = originalError;
const badWarnings = warnings.filter((message) =>
  /does not recognize|Invalid value for prop|Received .* attribute|Invalid DOM property/.test(
    message,
  ),
);
assert.deepEqual(badWarnings, []);
console.log(
  `Passed real Ant Design render checks for ${Object.keys(all).length} components, legacy fallbacks, flat overrides, collections, forms, icons, popup styles, splitter links, and carousel constraints.`,
);
console.log("Non-DOM warnings:", warnings.length);
