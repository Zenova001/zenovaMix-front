import {
  CopyOutlined,
  EyeInvisibleOutlined,
  EyeOutlined,
  MinusOutlined,
  PlusOutlined,
  SaveOutlined,
} from "@ant-design/icons";
import {
  Button,
  Card,
  Checkbox,
  Divider,
  Form,
  Input,
  InputNumber,
  message,
  Select,
  Space,
  Table,
  Typography,
} from "antd";
import "antd/dist/reset.css";
import React, { useMemo, useState } from "react";

// 定义字段类型
type FieldType = "string" | "number" | "boolean" | "object" | "array" | "null";

// 字段配置接口
interface FieldConfig {
  id: string;
  key: string; // 字段名
  type: FieldType;
  defaultValue: any; // 默认值
  description: string; // 描述
  required: boolean; // 是否必填
  children?: FieldConfig[]; // 嵌套对象/数组的子字段
}

// 默认字段配置
const defaultField: Omit<FieldConfig, "id"> = {
  key: "",
  type: "string",
  defaultValue: "",
  description: "",
  required: false,
  children: [],
};

const ResponseConfigEditor: React.FC = () => {
  const [form] = Form.useForm();
  const [fields, setFields] = useState<FieldConfig[]>([
    { ...defaultField, id: "1" },
  ]);
  const [generatedJson, setGeneratedJson] = useState<string>("{}");
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());

  // 生成唯一 ID
  const generateId = () =>
    `field_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  // 添加字段
  const addField = (parentId?: string) => {
    const newField: FieldConfig = { ...defaultField, id: generateId() };
    if (parentId) {
      // 添加子字段（嵌套对象/数组）
      setFields((prev) =>
        prev.map((field) => {
          if (field.id === parentId) {
            if (field.type === "object" || field.type === "array") {
              return {
                ...field,
                children: field.children
                  ? [...field.children, newField]
                  : [newField],
              };
            }
            return {
              ...field,
              children: [],
            };
          }
          // 递归处理深层嵌套
          if (field.children) {
            return {
              ...field,
              children: addNestedField(field.children, parentId, newField),
            };
          }
          return field;
        })
      );
    } else {
      // 添加顶级字段
      setFields((prev) => [...prev, newField]);
    }
  };

  // 递归添加嵌套字段
  const addNestedField = (
    children: FieldConfig[],
    parentId: string,
    newField: FieldConfig
  ): FieldConfig[] => {
    return children.map((child) => {
      if (child.id === parentId) {
        return {
          ...child,
          children: child.children ? [...child.children, newField] : [newField],
        };
      }
      if (child.children) {
        return {
          ...child,
          children: addNestedField(child.children, parentId, newField),
        };
      }
      return child;
    });
  };

  // 删除字段
  const deleteField = (id: string) => {
    const removeField = (fields: FieldConfig[]): FieldConfig[] => {
      return fields.filter((field) => {
        if (field.id === id) return false;
        if (field.children) {
          field.children = removeField(field.children);
        }
        return true;
      });
    };

    setFields((prev) => removeField(prev));
    setExpandedRows((prev) => {
      const newSet = new Set(prev);
      newSet.delete(id);
      return newSet;
    });
  };

  // 切换展开/折叠
  const toggleExpand = (id: string) => {
    setExpandedRows((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  // 字段值变更处理
  const handleFieldChange = (
    id: string,
    key: keyof FieldConfig,
    value: any,
    parentId?: string
  ) => {
    const updateField = (fields: FieldConfig[]): FieldConfig[] => {
      return fields.map((field) => {
        if (field.id === id) {
          // 类型切换时重置默认值
          if (key === "type") {
            let defaultValue: any = "";
            switch (value) {
              case "number":
                defaultValue = 0;
                break;
              case "boolean":
                defaultValue = false;
                break;
              case "object":
                defaultValue = {};
                break;
              case "array":
                defaultValue = [];
                break;
              case "null":
                defaultValue = null;
                break;
              default:
                defaultValue = "";
            }
            return { ...field, [key]: value, defaultValue };
          }
          return { ...field, [key]: value };
        }
        if (field.children) {
          field.children = updateField(field.children);
        }
        return field;
      });
    };

    setFields((prev) => updateField(prev));
  };

  // 生成响应式 JSON
  const generateResponseJson = useMemo(() => {
    const convertFieldsToJson = (
      fields: FieldConfig[]
    ): Record<string, any> => {
      const result: Record<string, any> = {};

      fields.forEach((field) => {
        if (!field.key) return; // 跳过空字段名

        let value = field.defaultValue;

        // 处理嵌套类型
        if (field.type === "object" && field.children) {
          value = convertFieldsToJson(field.children);
        } else if (field.type === "array" && field.children) {
          value = [convertFieldsToJson(field.children)]; // 数组默认包含一个元素
        }

        // 必填校验（这里只做标记，实际使用时可添加校验逻辑）
        if (field.required && (value === undefined || value === "")) {
          value = `[必填字段]`;
        }

        result[field.key] = value;
      });

      return result;
    };

    const json = convertFieldsToJson(fields);
    const formattedJson = JSON.stringify(json, null, 2);
    setGeneratedJson(formattedJson);
    return formattedJson;
  }, [fields]);

  // 复制 JSON 到剪贴板
  const copyToClipboard = () => {
    navigator.clipboard
      .writeText(generatedJson)
      .then(() => message.success("JSON 已复制到剪贴板"))
      .catch(() => message.error("复制失败，请手动复制"));
  };

  // 保存配置（实际项目中可对接后端接口）
  const saveConfig = () => {
    // 这里仅做演示，实际应发送 fields 数据到后端保存
    message.success("配置保存成功");
    console.log("保存的配置:", fields);
  };

  // 递归渲染表格数据（支持嵌套）
  const renderTableData = (fields: FieldConfig[], level = 0): any[] => {
    return fields.map((field) => {
      const hasChildren =
        (field.type === "object" || field.type === "array") &&
        field.children?.length;
      console.log(field.children);

      return {
        key: field.id,
        level,
        keyInput: (
          <Form.Item
            name={`${field.id}_key`}
            initialValue={field.key}
            rules={[{ required: true, message: "字段名不能为空" }]}
          >
            <Input
              placeholder="字段名"
              onChange={(e: any) =>
                handleFieldChange(field.id, "key", e.target.value)
              }
            />
          </Form.Item>
        ),
        type: (
          <Form.Item name={`${field.id}_type`} initialValue={field.type}>
            <Select
              onChange={(_: any, value: any) =>
                handleFieldChange(field.id, "type", value)
              }
            >
              <Select.Option value="string">字符串(string)</Select.Option>
              <Select.Option value="number">数字(number)</Select.Option>
              <Select.Option value="boolean">布尔(boolean)</Select.Option>
              <Select.Option value="object">对象(object)</Select.Option>
              <Select.Option value="array">数组(array)</Select.Option>
              <Select.Option value="null">空值(null)</Select.Option>
            </Select>
          </Form.Item>
        ),
        defaultValue: (
          <Form.Item
            name={`${field.id}_defaultValue`}
            initialValue={field.defaultValue}
          >
            {field.type === "number" ? (
              <InputNumber
                placeholder="默认值"
                style={{ width: "100%" }}
                onChange={(value: any) =>
                  handleFieldChange(field.id, "defaultValue", value)
                }
              />
            ) : field.type === "boolean" ? (
              <Checkbox
                checked={field.defaultValue}
                onChange={(e: any) =>
                  handleFieldChange(field.id, "defaultValue", e.target.checked)
                }
              />
            ) : field.type === "null" ? (
              <Input value="null" disabled style={{ width: "100%" }} />
            ) : (
              <Input
                placeholder="默认值"
                style={{ width: "100%" }}
                value={
                  field.defaultValue === null ? "null" : field.defaultValue
                }
                onChange={(e) =>
                  handleFieldChange(
                    field.id,
                    "defaultValue",
                    e.target.value === "null" ? null : e.target.value
                  )
                }
              />
            )}
          </Form.Item>
        ),
        required: (
          <Form.Item
            name={`${field.id}_required`}
            initialValue={field.required}
            valuePropName="checked"
          >
            <Checkbox
              onChange={(value: any) =>
                handleFieldChange(field.id, "required", value)
              }
            />
          </Form.Item>
        ),
        description: (
          <Form.Item
            name={`${field.id}_description`}
            initialValue={field.description}
          >
            <Input
              placeholder="字段描述"
              style={{ width: "100%" }}
              onChange={(e: any) =>
                handleFieldChange(field.id, "description", e.target.value)
              }
            />
          </Form.Item>
        ),
        action: (
          <Space size="small">
            {(field.type === "object" || field.type === "array") && (
              <Button
                icon={<PlusOutlined />}
                size="small"
                type="text"
                onClick={() => addField(field.id)}
              />
            )}
            <Button
              icon={<MinusOutlined />}
              size="small"
              type="text"
              danger
              onClick={() => deleteField(field.id)}
            />
            {hasChildren && (
              <Button
                icon={
                  expandedRows.has(field.id) ? (
                    <EyeOutlined />
                  ) : (
                    <EyeInvisibleOutlined />
                  )
                }
                size="small"
                type="text"
                onClick={() => toggleExpand(field.id)}
              />
            )}
          </Space>
        ),
        children:
          hasChildren && expandedRows.has(field.id)
            ? renderTableData(field.children!, level + 1)
            : null,
      };
    });
  };

  // 表格列配置
  const columns: any = [
    {
      title: "字段名",
      dataIndex: "keyInput",
      key: "key",
      width: "18%",
    },
    {
      title: "类型",
      dataIndex: "type",
      key: "type",
      width: "15%",
    },
    {
      title: "默认值",
      dataIndex: "defaultValue",
      key: "defaultValue",
      width: "20%",
    },
    {
      title: "必填",
      dataIndex: "required",
      key: "required",
      width: "10%",
      align: "center",
    },
    {
      title: "描述",
      dataIndex: "description",
      key: "description",
      width: "22%",
    },
    {
      title: "操作",
      dataIndex: "action",
      key: "action",
      width: "15%",
      align: "center",
    },
  ];

  return (
    <div>
      <Space direction="vertical" size="large">
        {/* 配置表格区域 */}
        <div>
          <div style={{ marginBottom: "16px", textAlign: "right" }}>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => addField()}
            >
              添加字段
            </Button>
          </div>
          <Form form={form} layout="horizontal">
            <Table
              columns={columns}
              dataSource={renderTableData(fields)}
              pagination={false}
              expandable={{
                expandedRowKeys: Array.from(expandedRows),
                expandRowByClick: false,
              }}
              rowClassName={(record) => `level-${record.level}`}
            />
          </Form>
        </div>

        {/* 生成结果区域 */}
        <Card title="生成的 JSON 响应" style={{ width: "100%" }}>
          <div
            style={{
              marginBottom: "16px",
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <Space size="small">
              <Button
                type="default"
                icon={<CopyOutlined />}
                onClick={copyToClipboard}
              >
                复制 JSON
              </Button>
              <Button
                type="primary"
                icon={<SaveOutlined />}
                onClick={saveConfig}
              >
                保存配置
              </Button>
            </Space>
          </div>
          <div
            style={{
              backgroundColor: "#f5f5f5",
              padding: "20px",
              borderRadius: "4px",
              overflowX: "auto",
              fontSize: "14px",
              lineHeight: "1.8",
              whiteSpace: "pre-wrap",
              minHeight: "200px",
            }}
          >
            {generatedJson}
          </div>
        </Card>
        <Divider orientation="left">使用说明</Divider>
        <Typography.Paragraph>
          1.
          点击"添加顶级字段"添加根级字段，支持嵌套对象/数组（选择类型后点击"+"添加子字段）
          <br />
          2. 字段类型切换时会自动重置默认值，可手动修改
          <br />
          3. 必填字段未填写时会标记为 [必填字段]，实际使用时可添加校验逻辑
          <br />
          4. 点击复制按钮可复制生成的 JSON，保存配置可对接后端接口持久化
        </Typography.Paragraph>
      </Space>

      {/* 自定义样式 */}
      <style>
        {`
          .level-0 td {
            font-weight: 500;
          }
          .level-1 td {
            padding-left: 30px !important;
          }
          .level-2 td {
            padding-left: 60px !important;
          }
          .level-3 td {
            padding-left: 90px !important;
          }
          .ant-table-expanded-row td {
            background-color: #fafafa;
          }
        `}
      </style>
    </div>
  );
};

export default ResponseConfigEditor;
