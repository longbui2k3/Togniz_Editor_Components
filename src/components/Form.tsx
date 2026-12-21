/** @jsxImportSource @emotion/react */
"use client";
import {
  Form as FormAntd,
  type FormProps,
  type FormItemProps,
  Typography,
} from "antd";
import {
  CSSProperties,
  ComponentType,
  RefAttributes,
  ReactNode,
  forwardRef,
  memo,
  useEffect,
  useRef,
} from "react";
import isEqual from "lodash/isEqual.js";
import { removeUndefinedValues } from "../utils/removeUndefinedValues.js";
import {
  FlatStyleProps,
  componentCss,
  legacyProps,
  nativeProps,
  parseJsonValue,
} from "../styles/flatProps.js";

export interface FlatLabelGrid {
  labelSpan?: number;
  labelOffset?: number;
  wrapperSpan?: number;
  wrapperOffset?: number;
}
export interface FormPropsExtended
  extends Omit<
      FormProps,
      | "style"
      | "children"
      | "labelCol"
      | "wrapperCol"
      | "initialValues"
      | keyof FlatStyleProps
    >,
    FlatStyleProps,
    FlatLabelGrid {
  children?: ReactNode;
  initialValuesJson?: string;
  /** Current form values; initialValuesJson remains the initial/default data. */
  values?: Record<string, unknown>;
}
export interface FormItemPropsExtended
  extends Omit<
      FormItemProps,
      | "style"
      | "label"
      | "labelCol"
      | "wrapperCol"
      | "initialValue"
      | keyof FlatStyleProps
    >,
    FlatStyleProps,
    FlatLabelGrid {
  labelText?: string;
  labelColor?: string;
  labelFontSize?: number;
  initialValueJson?: string;
}
const gridKeys = [
  "labelCol",
  "wrapperCol",
  "labelSpan",
  "labelOffset",
  "wrapperSpan",
  "wrapperOffset",
];
function labelGrid(props: FlatLabelGrid) {
  const legacy = legacyProps<Pick<FormProps, "labelCol" | "wrapperCol">>(props);
  return {
    labelCol:
      props.labelSpan !== undefined || props.labelOffset !== undefined
        ? {
            ...legacy.labelCol,
            ...removeUndefinedValues({
              span: props.labelSpan,
              offset: props.labelOffset,
            }),
          }
        : legacy.labelCol,
    wrapperCol:
      props.wrapperSpan !== undefined || props.wrapperOffset !== undefined
        ? {
            ...legacy.wrapperCol,
            ...removeUndefinedValues({
              span: props.wrapperSpan,
              offset: props.wrapperOffset,
            }),
          }
        : legacy.wrapperCol,
  };
}
export const Form = memo(
  forwardRef<HTMLElement, FormPropsExtended>((props, ref) => {
    const [form] = FormAntd.useForm(props.form);
    const legacy = legacyProps<Pick<FormProps, "initialValues">>(props);
    const parsed = parseJsonValue(
      props.initialValuesJson,
      legacy.initialValues,
    );
    const initialValues =
      parsed && typeof parsed === "object" && !Array.isArray(parsed)
        ? parsed
        : undefined;
    const values = props.values ?? initialValues;
    const previousValues = useRef(values);
    useEffect(() => {
      // Let Ant Design initialize field-level defaults; only apply external changes.
      if (isEqual(previousValues.current, values)) return;
      previousValues.current = values;
      const next = values ?? {};
      const current = form.getFieldsValue(true);
      if (isEqual(current, next)) return;
      const cleared = Object.fromEntries(
        Object.keys(current).map((key) => [key, undefined]),
      );
      form.setFieldsValue({ ...cleared, ...next });
    }, [form, values]);
    return (
      <FormAntd
        {...nativeProps(props, [
          ...gridKeys,
          "initialValuesJson",
          "initialValues",
          "configProvider",
          "values",
          "onValuesChange",
        ])}
        form={form}
        onValuesChange={(changedValues, values) => {
          props.onValuesChange?.(changedValues, values);
          props.onPropsChange?.({ values });
        }}
        {...labelGrid(props)}
        initialValues={props.values ?? initialValues}
        ref={(formRef) => {
          const element = formRef?.nativeElement;
          if (element && ref) {
            if (typeof ref === "function") ref(element);
            else ref.current = element;
          }
        }}
        css={componentCss(props)}
      >
        {props.children}
      </FormAntd>
    );
  }),
);

const FormItemWithRef = FormAntd.Item as ComponentType<
  FormItemProps & RefAttributes<HTMLDivElement>
>;
export const FormItem = memo(
  forwardRef<HTMLDivElement, FormItemPropsExtended>((props, ref) => {
    const legacy = legacyProps<{
      label?: { content?: string; style?: CSSProperties };
      initialValue?: unknown;
    }>(props);
    const label = props.labelText ?? legacy.label?.content;
    const itemProps = {
      ...nativeProps(props, [
        ...gridKeys,
        "label",
        "labelText",
        "labelColor",
        "labelFontSize",
        "initialValue",
        "initialValueJson",
      ]),
      ...labelGrid(props),
      initialValue: parseJsonValue(props.initialValueJson, legacy.initialValue),
      label: label ? (
        <Typography.Text
          style={{
            ...legacy.label?.style,
            ...removeUndefinedValues({
              color: props.labelColor,
              fontSize: props.labelFontSize,
            }),
          }}
        >
          {label}
        </Typography.Text>
      ) : undefined,
    };
    if (props.name !== undefined && props.name !== null && props.name !== "") {
      return (
        <div ref={ref} css={componentCss(props)}>
          <FormItemWithRef {...itemProps}>
            {props.children as ReactNode}
          </FormItemWithRef>
        </div>
      );
    }
    return (
      <FormItemWithRef {...itemProps} ref={ref} css={componentCss(props)}>
        {props.children as ReactNode}
      </FormItemWithRef>
    );
  }),
);
