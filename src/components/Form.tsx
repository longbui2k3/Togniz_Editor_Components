/** @jsxImportSource @emotion/react */
"use client";
import { UserComponent } from "@craftjs/core";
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
} from "react";
import { removeUndefinedValues } from "../utils/removeUndefinedValues.js";
import { Selector } from "../editor/Selector.js";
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
export const FormSelector: UserComponent<FormPropsExtended> = (props) => (
  <Selector as={Form} props={props} />
);
export const FormItemSelector: UserComponent<FormItemPropsExtended> = (
  props,
) => <Selector as={FormItem} props={props} />;
export const Form = memo(
  forwardRef<HTMLElement, FormPropsExtended>((props, ref) => {
    const legacy = legacyProps<Pick<FormProps, "initialValues">>(props);
    const parsed = parseJsonValue(
      props.initialValuesJson,
      legacy.initialValues,
    );
    const initialValues =
      parsed && typeof parsed === "object" && !Array.isArray(parsed)
        ? parsed
        : undefined;
    return (
      <FormAntd
        {...nativeProps(props, [
          ...gridKeys,
          "initialValuesJson",
          "initialValues",
          "configProvider",
        ])}
        {...labelGrid(props)}
        initialValues={initialValues}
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
