import MyIcon from "@/components/MyIcon";
import { Avatar, Col, Empty, Form, Input, Row, Select } from "antd";
import React, { useEffect, useRef } from "react";
import JsonEditor, {
  JsonEditorRef,
} from "../../CustomComponent/views/JsonEditor";
import { MixScriptNode } from "../scripts/common/base";

export const WITH_NEXT_NODE_SCRIPT_RESULT_LOGIC_OPTIONS = [
  {
    label: "与",
    value: "and",
  },
  {
    label: "或",
    value: "or",
  },
  {
    label: "单节点脚本",
    value: "single",
  },
];

export const NODE_TYPE_OPTIONS = [
  {
    label: "前端触发事件",
    value: "trigger",
  },
  {
    label: "前端校验事件",
    value: "validator",
  },
  {
    label: "普通",
    value: "normal",
  },
];

interface MixScriptNodeBaseConfigProps {
  mixScriptNode: MixScriptNode;
  setMixScriptNode: (mixScriptNode: MixScriptNode) => void;
  mode?: string;
}

const MixScriptNodeBaseConfig: React.FC<MixScriptNodeBaseConfigProps> = ({
  mixScriptNode,
  setMixScriptNode,
  mode,
}) => {
  const layout = {
    labelCol: { span: 12 },
    wrapperCol: { span: 24 },
  };
  const LANGUAGE_OPTIONS = [
    {
      label: (
        <div>
          <MyIcon iconName="nova-java" />
          <span className={"text-blue-500 ml-1"}>JAVA</span>
        </div>
      ),
      value: "java",
    },
    {
      label: (
        <div>
          <MyIcon iconName="nova-typescript" />
          <span className={"text-blue-500 ml-1"}>Typescript</span>
        </div>
      ),
      disabled: mode !== "mixed",
      value: "typescript",
    },
    {
      label: (
        <div>
          <MyIcon iconName="icon-javascript" />
          <span className={"text-blue-500 ml-1"}>Javascript</span>
        </div>
      ),
      disabled: mode !== "mixed",
      value: "javascript",
    },
    {
      label: (
        <div>
          <MyIcon iconName="nova-FileTsx" />
          <span className={"text-blue-500 ml-1"}>TSX</span>
        </div>
      ),
      disabled: mode !== "mixed",
      value: "tsx",
    },
    {
      label: (
        <div>
          <MyIcon iconName="nova-html" />
          <span className={"text-blue-500 ml-1"}>HTML</span>
        </div>
      ),
      disabled: mode !== "mixed",
      value: "html",
    },
  ];
  const validateMessages = {};

  const onFinish = (values: any) => {
    console.log("onFinish", values);
  };

  const [form] = Form.useForm();

  const staticPlaceholderMapEditorRef = useRef<JsonEditorRef>(null);
  const statiContextVariablesMapEditorRef = useRef<JsonEditorRef>(null);

  // 使用 useEffect 设置初始值
  useEffect(() => {
    // 获取当前表单值
    const currentFormValues = form.getFieldsValue();

    // 浅比较表单值与外部mixScriptNode，避免不必要的更新
    const isEqual = Object.keys(mixScriptNode).every((key) => {
      // @ts-ignore
      return mixScriptNode[key] === currentFormValues[key];
    });

    if (!isEqual) {
      form.setFieldsValue(mixScriptNode);
      // 同步静态占位符定义到JSON字符串
      if (
        staticPlaceholderMapEditorRef.current &&
        mixScriptNode.staticPlaceholderMap
      ) {
        staticPlaceholderMapEditorRef.current.syncValueToJsonEditor(
          form.getFieldValue("staticPlaceholderMap") || {}
        );
      }
      // 同步静态上下文变量定义到JSON字符串
      if (
        statiContextVariablesMapEditorRef.current &&
        mixScriptNode.statiContextVariablesMap
      ) {
        statiContextVariablesMapEditorRef.current.syncValueToJsonEditor(
          form.getFieldValue("statiContextVariablesMap") || {}
        );
      }
    }
  }, [mixScriptNode]);

  // 在组件内部或组件外部定义此函数
  const formatDateTime = (dateStr: any) => {
    if (!dateStr) return "";

    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return String(dateStr);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");

    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  };

  return (
    <>
      {JSON.stringify(mixScriptNode) !== "{}" && (
        <Form
          form={form}
          {...layout}
          layout="vertical"
          name="nest-messages"
          onFinish={onFinish}
          initialValues={mixScriptNode}
          onValuesChange={(changedValues, allValues) => {
            setMixScriptNode({ ...allValues });
          }}
          validateMessages={validateMessages}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="language" label="语言">
                <Select options={LANGUAGE_OPTIONS} placeholder="请选择语言" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="withNextNodeScriptResultLogic"
                label="与下一个节点脚本结果逻辑"
              >
                <Select
                  options={WITH_NEXT_NODE_SCRIPT_RESULT_LOGIC_OPTIONS}
                  placeholder="与下一个节点脚本结果逻辑"
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item name="codeName" label="脚本名称">
                <Input placeholder="请输入脚本名称" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="executionType" label="执行环境">
                <Select placeholder="请选择执行环境">
                  <Select.Option value="normalExecution">普通</Select.Option>
                  <Select.Option value="sandboxExecution">沙盒</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="executeMethodName" label="执行主方法名">
                <Input placeholder="请输入执行主方法名" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="codeDescription" label="脚本描述">
                <Input.TextArea />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="静态占位符定义" name="staticPlaceholderMap">
                {/*<JsonKeyValueEditor ref={staticPlaceholderMapEditorRef} name="staticPlaceholderMap" addButtonText={'新增静态占位符'} />*/}
                <JsonEditor
                  ref={staticPlaceholderMapEditorRef}
                  setEditorValue={(value) => {
                    mixScriptNode.staticPlaceholderMap = value;
                    // setStaticPlaceholderMap(value)
                  }}
                  name="staticPlaceholderMap"
                  addButtonText={"新增静态占位符"}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="静态上下文变量定义"
                name="statiContextVariablesMap"
              >
                {/*<JsonKeyValueEditor ref={statiContextVariablesMapEditorRef} name="statiContextVariablesMap" addButtonText={'新增静态上下文变量'} />*/}
                <JsonEditor
                  ref={statiContextVariablesMapEditorRef}
                  setEditorValue={(value) => {
                    mixScriptNode.statiContextVariablesMap = value;
                  }}
                  name="statiContextVariablesMap"
                  addButtonText={"新增静态上下文变量"}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="scriptPrefixStr" label="代码前缀">
                <Input.TextArea />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="scriptSuffixStr" label="代码后缀">
                <Input.TextArea />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="创建时间">
                <span>
                  {form.getFieldValue("createTime")
                    ? formatDateTime(form.getFieldValue("createTime"))
                    : ""}
                </span>
              </Form.Item>
              <Form.Item
                name="createTime"
                label="创建时间"
                className={"hidden"}
              >
                <Input disabled={true} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="更新时间">
                <span>
                  {form.getFieldValue("updateTime")
                    ? formatDateTime(form.getFieldValue("updateTime"))
                    : formatDateTime(new Date())}
                </span>
              </Form.Item>
              <Form.Item
                name="updateTime"
                label="更新时间"
                className={"hidden"}
              >
                <Input disabled={true} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="creator" label="创建者">
                {form.getFieldValue("creator") ? (
                  <>
                    <Avatar src={form.getFieldValue("creator")?.hrupImg} />
                    <span className={"ml-2"}>
                      {form.getFieldValue("creator")?.hrupName}
                    </span>
                  </>
                ) : (
                  <Empty description={"暂无相关创建者"} />
                )}
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="modifier" label="更新者">
                {form.getFieldValue("modifier") ? (
                  <>
                    <Avatar src={form.getFieldValue("modifier")?.hrupImg} />
                    <span className={"ml-2"}>
                      {form.getFieldValue("modifier")?.hrupName}
                    </span>
                  </>
                ) : (
                  <Empty description={"暂无相关更新者"} />
                )}
              </Form.Item>
            </Col>
          </Row>
        </Form>
      )}
    </>
  );
};

export default MixScriptNodeBaseConfig;
