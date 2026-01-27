import MyIcon from "@/components/MyIcon";
import {
  BgColorsOutlined,
  CheckOutlined,
  DownOutlined,
  EyeOutlined,
  FileSearchOutlined,
  FileTextOutlined,
  FilterOutlined,
  InfoCircleOutlined,
  MinusOutlined,
  PlusCircleOutlined,
  PlusOutlined,
  SettingOutlined,
  UpOutlined,
} from "@ant-design/icons";
import {
  Button,
  Card,
  Checkbox,
  Col,
  Collapse,
  CollapseProps,
  Divider,
  Dropdown,
  Form,
  Input,
  MenuProps,
  Modal,
  Row,
  Select,
  Splitter,
  Tag,
  Tooltip,
} from "antd";
import React, { useEffect, useRef, useState } from "react";
import { FilterCondition } from "../../CodeEditor/scripts/common/base";
import {
  FieldConfig,
  FieldConfigItem,
} from "../../CustomComponent/views/FieldConfigItem";

// 字段选项
export let FIELD_OPTIONS = [
  { value: "id", label: "ID" },
  // { value: 'customer_name', label: '客户名称' },
  // { value: 'order_no', label: '订单编号' },
  // { value: 'amount', label: '金额' },
  // { value: 'status', label: '状态' },
  // { value: 'create_time', label: '创建时间' },
  // { value: 'product_type', label: '产品类型' },
  // { value: 'region', label: '地区' },
  // { value: 'sales_person', label: '销售人员' },
  // // 示例JSON字段
  // { value: 'data.name', label: '数据.名称 (JSON)' },
  // { value: 'data.address.city', label: '数据.地址.城市 (JSON)' },
  // { value: 'users[*].name', label: '用户列表.名称 (JSON数组)' },
];

// 操作符选项 - 根据FilterCondition.java扩展
export const OPERATOR_OPTIONS = [
  // 普通条件
  { value: "=", label: "等于" },
  { value: "<>", label: "不等于" },
  { value: ">", label: "大于" },
  { value: "<", label: "小于" },
  { value: ">=", label: "大于等于" },
  { value: "<=", label: "小于等于" },
  { value: "LIKE", label: "包含" },
  { value: "NOT LIKE", label: "不包含" },
  { value: "IN", label: "属于" },
  { value: "NOT IN", label: "不属于" },
  { value: "REGEXP", label: "正则匹配" },

  // JSON格式字段
  { value: "?", label: "匹配单个键名" },
  { value: "?|", label: "匹配任意一个键名" },
  { value: "?&", label: "匹配所有键名" },
  { value: "@>", label: "包含指定元素或键值对" },

  // // JSON对象条件
  // { value: 'JSON_FIELD_EQ', label: 'JSON字段等于', sql: '=' },
  // { value: 'JSON_FIELD_LIKE', label: 'JSON字段包含', sql: 'LIKE' },
  // { value: 'JSON_FIELD_GT', label: 'JSON字段大于', sql: '>' },
  // { value: 'JSON_FIELD_LT', label: 'JSON字段小于', sql: '<' },
  // { value: 'JSON_FIELD_GTE', label: 'JSON字段大于等于', sql: '>=' },
  // { value: 'JSON_FIELD_LTE', label: 'JSON字段小于等于', sql: '<=' },
  // // JSON数组条件
  // { value: 'JSON_ARRAY_CONTAINS', label: 'JSON数组包含', sql: 'JSON_CONTAINS' },
  // { value: 'JSON_ARRAY_CONTAINS_ANY', label: 'JSON数组包含任一', sql: 'JSON_CONTAINS_ANY' },
  // { value: 'JSON_ARRAY_CONTAINS_ALL', label: 'JSON数组包含全部', sql: 'JSON_CONTAINS_ALL' },

  // 自定义条件
  { value: "customSQL", label: "自定义SQL" },
];

// 逻辑连接词选项 - 与Java保持一致
export const LOGICAL_OPTIONS = [
  { value: "AND", label: "并且" },
  { value: "OR", label: "或者" },
  { value: "AND NOT", label: "并且不" },
  { value: "OR NOT", label: "或者不" },
];

// 深度样式配置
const DEPTH_STYLES = [
  {
    borderColor: "#1890ff",
    bgColor: "#e6f7ff",
    lightBg: "#f0f8ff",
    tagColor: "#1890ff",
  },
  {
    borderColor: "#52c41a",
    bgColor: "#f6ffed",
    lightBg: "#f9fff5",
    tagColor: "#52c41a",
  },
  {
    borderColor: "#faad14",
    bgColor: "#fff7e6",
    lightBg: "#fffbf0",
    tagColor: "#faad14",
  },
  {
    borderColor: "#f5222d",
    bgColor: "#fff1f0",
    lightBg: "#fff5f5",
    tagColor: "#f5222d",
  },
];

// 组件属性接口
interface FilterConditionModalProps {
  componentKey: string;
  visible: boolean;
  onCancel: () => void;
  onConfirm: (filterConditionList: FilterCondition[]) => void;
  initialConditions?: FilterCondition[];
  initialFieldConfigs?: FieldConfig[];
}

// 条件项属性接口（递归使用）
interface ConditionItemProps {
  condition: FilterCondition;
  conditions: FilterCondition[];
  setConditions: React.Dispatch<React.SetStateAction<FilterCondition[]>>;
  depth?: number;
  parentPath?: string;
}

// 递归条件项组件
const ConditionItem: React.FC<ConditionItemProps> = ({
  condition,
  conditions,
  setConditions,
  depth = 0,
  parentPath = "",
}) => {
  const depthStyle = DEPTH_STYLES[Math.min(depth, DEPTH_STYLES.length - 1)];
  const jsonPath =
    condition.field.includes(".") || condition.field.includes("[*]");
  const [isExpanded, setIsExpanded] = useState(true);

  // 创建新条件
  const createCondition = (): FilterCondition => {
    return {
      id: `condition-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      logicalConnectionWord: "AND",
      field: "customer_name",
      condition: "=",
      value: "",
    };
  };

  // 更新条件字段 - 添加明确的返回类型
  const updateCondition = (
    field: keyof FilterCondition,
    value: any,
    targetConditions: FilterCondition[] = conditions
  ): FilterCondition[] => {
    return targetConditions.map((item) => {
      if (item.id === condition.id) {
        return { ...item, [field]: value };
      }
      if (item.childrenFilterConditions) {
        return {
          ...item,
          childrenFilterConditions: updateCondition(
            field,
            value,
            item.childrenFilterConditions
          ),
        };
      }
      return item;
    });
  };

  // 处理条件更新
  const handleFieldChange = (field: keyof FilterCondition, value: any) => {
    const updatedConditions = updateCondition(field, value);
    setConditions(updatedConditions);
  };

  // 删除条件 - 添加明确的返回类型
  const removeCondition = (
    targetConditions: FilterCondition[] = conditions
  ): FilterCondition[] => {
    return targetConditions
      .filter((item) => item.id !== condition.id)
      .map((item) => {
        if (item.childrenFilterConditions) {
          return {
            ...item,
            childrenFilterConditions: removeCondition(
              item.childrenFilterConditions
            ),
          };
        }
        return item;
      });
  };

  // 处理条件删除
  const handleRemoveCondition = () => {
    const updatedConditions = removeCondition();
    setConditions(updatedConditions);
  };

  // 添加子条件
  const addChildCondition = () => {
    const newChild = createCondition();

    // 递归辅助函数 - 添加明确的返回类型
    const addChildConditionToTarget = (
      targetConditions: FilterCondition[]
    ): FilterCondition[] => {
      return targetConditions.map((item) => {
        if (item.id === condition.id) {
          return {
            ...item,
            childrenFilterConditions: [
              ...(item.childrenFilterConditions || []),
              newChild,
            ],
          };
        }
        if (item.childrenFilterConditions) {
          return {
            ...item,
            childrenFilterConditions: addChildConditionToTarget(
              item.childrenFilterConditions
            ),
          };
        }
        return item;
      });
    };

    const updatedConditions = addChildConditionToTarget(conditions);
    setConditions(updatedConditions);
  };

  return (
    <div>
      {/* 条件项 */}
      <div
        key={condition.id}
        style={{
          marginBottom: "12px",
          padding: "12px",
          borderRadius: "8px",
          border: `1px solid ${depthStyle.borderColor}`,
          backgroundColor:
            depth === 0 ? depthStyle.lightBg : depthStyle.bgColor,
          display: "flex",
          alignItems: "center",
          gap: "12px",
          flexWrap: "wrap",
          boxShadow: depth === 0 ? "0 2px 8px rgba(0, 0, 0, 0.08)" : "none",
          transition: "all 0.3s ease",
        }}
      >
        <Row style={{ width: "100%" }}>
          <Col span={1}>
            {/* 层级指示 */}
            <div
              style={{
                width: "24px",
                height: "24px",
                borderRadius: "50%",
                backgroundColor: depthStyle.borderColor,
                color: "white",
                fontSize: "12px",
                fontWeight: "bold",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                flexShrink: 0,
              }}
              onClick={() => setIsExpanded(!isExpanded)}
              title={isExpanded ? "收起" : "展开"}
            >
              {isExpanded ? <DownOutlined /> : <UpOutlined />}
            </div>
          </Col>

          <Col span={4} offset={1}>
            {/* 逻辑连接词 */}
            <Select
              value={condition.logicalConnectionWord}
              onChange={(value) =>
                handleFieldChange("logicalConnectionWord", value)
              }
              options={LOGICAL_OPTIONS}
              // style={{ width: '120px' }}
              style={{ width: "100%" }}
              size="small"
              placeholder="逻辑关系"
            />
          </Col>

          <Col span={5}>
            {/* 字段 */}
            <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <Select
                value={condition.field}
                onChange={(value) => handleFieldChange("field", value)}
                options={FIELD_OPTIONS}
                // style={{ width: '180px' }}
                style={{ width: "100%" }}
                size="small"
                placeholder="选择字段"
              />
              {jsonPath && (
                <Tooltip title="该字段为JSON路径格式">
                  <InfoCircleOutlined
                    style={{ color: "#1890ff", fontSize: "14px" }}
                  />
                </Tooltip>
              )}
            </div>
          </Col>

          <Col span={5}>
            {/* 条件词（操作符） */}
            <Select
              value={condition.condition}
              onChange={(value) => handleFieldChange("condition", value)}
              options={OPERATOR_OPTIONS}
              // style={{ width: '140px' }}
              style={{ width: "100%" }}
              size="small"
              placeholder="条件词"
              filterOption={(input, option) => {
                if (!option) return false;
                return (
                  option.label.toLowerCase().includes(input.toLowerCase()) ||
                  option.value.toLowerCase().includes(input.toLowerCase())
                );
              }}
            />
          </Col>

          <Col span={5}>
            {/* 值 */}
            <Tooltip
              title={
                condition.condition === "customSQL"
                  ? "请输入有效的SQL片段，如：status = 1 AND amount > 100"
                  : condition.condition.includes("JSON_")
                  ? "JSON路径值，请根据字段类型输入"
                  : "请输入比较值"
              }
            >
              <Input
                value={condition.value}
                onChange={(e) => handleFieldChange("value", e.target.value)}
                placeholder={
                  condition.condition === "customSQL"
                    ? "输入SQL片段"
                    : condition.condition.includes("IN") ||
                      condition.condition.includes("NOT IN")
                    ? "多个值用逗号分隔"
                    : "请输入值"
                }
                // style={{ width: '180px' }}
                style={{ width: "100%" }}
                size="small"
              />
            </Tooltip>
          </Col>

          <Col span={2} offset={1}>
            {/* 添加子条件按钮 */}
            {/*<Button
                    type="dashed"
                    icon={<PlusOutlined />}
                    onClick={addChildCondition}
                    size="small"
                    style={{ color: '#52c41a', borderColor: '#52c41a'}}
                    title="添加子条件"
                >
                </Button>*/}
            <Button
              type="text"
              danger
              icon={<PlusOutlined />}
              onClick={addChildCondition}
              size="small"
              style={{
                color: "#52c41a",
                borderColor: "#52c41a",
                marginLeft: "auto",
              }}
              title="添加子条件"
            ></Button>

            {/* 删除按钮 */}
            <Button
              type="text"
              danger
              icon={<MinusOutlined />}
              onClick={handleRemoveCondition}
              size="small"
              style={{
                color: "#ea1c1c",
                borderColor: "#ea1c1c",
                marginLeft: "auto",
              }}
              title="删除条件"
            ></Button>
          </Col>
        </Row>
      </div>

      {/* 子条件列表 - 分组显示 */}
      {isExpanded &&
        condition.childrenFilterConditions &&
        condition.childrenFilterConditions.length > 0 && (
          <div
            style={{
              marginLeft: "20px",
              marginTop: "-8px",
              marginBottom: "12px",
              padding: "16px",
              borderRadius: "8px",
              border: `1px dashed ${depthStyle.borderColor}`,
              backgroundColor: depthStyle.lightBg,
            }}
          >
            <div
              style={{
                marginBottom: "12px",
                fontSize: "12px",
                color: depthStyle.borderColor,
              }}
            >
              <BgColorsOutlined style={{ marginRight: "4px" }} />
              子条件组 ({condition.childrenFilterConditions.length}个条件)
            </div>
            {condition.childrenFilterConditions.map((childCondition) => (
              <ConditionItem
                key={childCondition.id}
                condition={childCondition}
                conditions={conditions}
                setConditions={setConditions}
                depth={depth + 1}
                parentPath={`${parentPath}${parentPath ? "." : ""}${
                  condition.id
                }`}
              />
            ))}
          </div>
        )}
    </div>
  );
};

// 转换条件为SQL语句 - 参考Java类的实现
const generateSQL = (conditions: FilterCondition[]): string => {
  if (!conditions || conditions.length === 0) return "";

  const buildConditionSQL = (condition: FilterCondition): string => {
    let filterCondition = "";
    const field = condition.field;
    const cond = condition.condition;
    const value = condition.value;
    let logical = condition.logicalConnectionWord;
    let logicalB = condition.logicalConnectionWord;

    // 处理子条件
    if (
      condition.childrenFilterConditions &&
      condition.childrenFilterConditions.length > 0
    ) {
      logical = "";
    }

    // // 检查是否为JSON路径格式
    // const isJsonPath = field.includes('.') || field.includes('[*]');
    //
    // // JSON路径处理
    // if (isJsonPath) {
    //     let jsonField: string;
    //     let jsonPath: string;
    //     const isJsonArray = field.includes('[*]');
    //
    //     if (isJsonArray) {
    //         jsonField = field.split('[*]')[0];
    //         jsonPath = field.substring(jsonField.length + 4);
    //     } else {
    //         jsonField = field.split('.')[0];
    //         jsonPath = field.substring(jsonField.length + 1);
    //     }
    //
    //     // 构建JSONB路径表达式
    //     let jsonbPath = jsonField;
    //     for (const key of jsonPath.split('.')) {
    //         jsonbPath += "->'" + key + "'";
    //     }
    //
    //     // JSON对象字段条件
    //     if (cond === 'JSON_FIELD_EQ') {
    //         filterCondition = ` ${logical} (${jsonbPath} = '${value}') `;
    //     } else if (cond === 'JSON_FIELD_LIKE') {
    //         filterCondition = ` ${logical} (${jsonbPath} LIKE '%${value}%') `;
    //     } else if (cond === 'JSON_FIELD_GT') {
    //         filterCondition = ` ${logical} (${jsonbPath} > ${value}) `;
    //     } else if (cond === 'JSON_FIELD_LT') {
    //         filterCondition = ` ${logical} (${jsonbPath} < ${value}) `;
    //     } else if (cond === 'JSON_FIELD_GTE') {
    //         filterCondition = ` ${logical} (${jsonbPath} >= ${value}) `;
    //     } else if (cond === 'JSON_FIELD_LTE') {
    //         filterCondition = ` ${logical} (${jsonbPath} <= ${value}) `;
    //     } else if (cond === 'JSON_ARRAY_CONTAINS') {
    //         filterCondition = ` ${logical} (${jsonField} @> '${value}') `;
    //     }
    // }

    // 针对JSON格式的字段条件
    if (cond === "?") {
      filterCondition = ` ${logical} (${field} ? '${value}') `;
    }
    if (cond === "?|") {
      filterCondition = ` ${logical} (${field} ?| array[${value}]) `;
    }
    if (cond === "?&") {
      filterCondition = ` ${logical} (${field} ?& array[${value}]) `;
    }
    if (cond === "@>") {
      filterCondition = ` ${logical} (${field} @> '${value}') `;
    }

    // 普通条件处理
    if (cond === "LIKE") {
      filterCondition = ` ${logical} (${field} ${cond} '%${value}%') `;
    }

    if (cond === "REGEXP") {
      filterCondition = ` ${logical} (${field} ~ '${value}') `;
    }

    if (
      cond === "=" ||
      cond === "<>" ||
      cond === ">" ||
      cond === "<" ||
      cond === ">=" ||
      cond === "<="
    ) {
      filterCondition = ` ${logical} (${field} ${cond} ${value}) `;
    }

    if (cond === "IN" || cond === "NOT IN") {
      filterCondition = ` ${logical} (${field} ${cond} (${value})) `;
    }

    if (cond === "customSQL") {
      filterCondition = ` ${logical} (${value}) `;
    }

    // 处理子条件
    if (
      condition.childrenFilterConditions &&
      condition.childrenFilterConditions.length > 0
    ) {
      const childrenSQL = condition.childrenFilterConditions
        .map(buildConditionSQL)
        .join("");

      filterCondition = ` ${logicalB} (${filterCondition.trim()} ${childrenSQL.trim()}) `;
    }

    return filterCondition;
  };

  let sql = conditions.map(buildConditionSQL).join("");
  // // 移除第一个条件的逻辑连接词
  // if (sql.startsWith(' AND ') || sql.startsWith(' OR ') || sql.startsWith(' AND NOT ') || sql.startsWith(' OR NOT ')) {
  //     sql = sql.substring(sql.indexOf('('));
  // }
  return sql;
};

// 生成大白话解释
const generatePlainText = (conditions: FilterCondition[]): string => {
  if (!conditions || conditions.length === 0) return "没有设置任何条件";

  const buildExplanation = (condition: FilterCondition): string => {
    const cond = condition.condition;
    const value = condition.value;
    const fieldLabel =
      FIELD_OPTIONS.find((opt) => opt.value === condition.field)?.label ||
      condition.field;
    const operatorLabel =
      OPERATOR_OPTIONS.find((opt) => opt.value === condition.condition)
        ?.label || condition.condition;
    let logicalLabel =
      LOGICAL_OPTIONS.find(
        (opt) => opt.value === condition.logicalConnectionWord
      )?.label || condition.logicalConnectionWord;
    const logicalLabelB =
      LOGICAL_OPTIONS.find(
        (opt) => opt.value === condition.logicalConnectionWord
      )?.label || condition.logicalConnectionWord;

    let explanation = "";
    if (condition.logicalConnectionWord) {
      explanation += `${logicalLabel} `;
    }

    explanation += `${fieldLabel} ${operatorLabel} ${condition.value}`;

    // 处理子条件
    if (
      condition.childrenFilterConditions &&
      condition.childrenFilterConditions.length > 0
    ) {
      const childrenExplanation = condition.childrenFilterConditions
        .map(buildExplanation)
        .join(" ");
      explanation += `（${childrenExplanation}）`;
    }

    // 处理子条件
    if (
      condition.childrenFilterConditions &&
      condition.childrenFilterConditions.length > 0
    ) {
      logicalLabel = "";
    }

    // 针对JSON格式的字段条件
    if (cond === "?") {
      explanation = ` ${logicalLabel} (${fieldLabel} ${operatorLabel} '${value}') `;
    }
    if (cond === "?|") {
      explanation = ` ${logicalLabel} (${fieldLabel} ${operatorLabel} array[${value}]) `;
    }
    if (cond === "?&") {
      explanation = ` ${logicalLabel} (${fieldLabel} ${operatorLabel} array[${value}]) `;
    }
    if (cond === "@>") {
      explanation = ` ${logicalLabel} (${fieldLabel} ${operatorLabel} '${value}') `;
    }

    // 普通条件处理
    if (cond === "LIKE") {
      explanation = ` ${logicalLabel} (${fieldLabel} ${operatorLabel} '%${value}%') `;
    }

    if (cond === "REGEXP") {
      explanation = ` ${logicalLabel} (${fieldLabel} ${operatorLabel} '${value}') `;
    }

    if (
      cond === "=" ||
      cond === "<>" ||
      cond === ">" ||
      cond === "<" ||
      cond === ">=" ||
      cond === "<="
    ) {
      explanation = ` ${logicalLabel} (${fieldLabel} ${operatorLabel} ${value}) `;
    }

    if (cond === "IN" || cond === "NOT IN") {
      explanation = ` ${logicalLabel} (${fieldLabel} ${operatorLabel} (${value})) `;
    }

    if (cond === "customSQL") {
      explanation = ` ${logicalLabel} (${value}) `;
    }

    // 处理子条件
    if (
      condition.childrenFilterConditions &&
      condition.childrenFilterConditions.length > 0
    ) {
      const childrenSQL = condition.childrenFilterConditions
        .map(buildExplanation)
        .join("");

      explanation = ` ${logicalLabelB} (${explanation.trim()} ${childrenSQL.trim()}) `;
    }

    return explanation;
  };

  return conditions.map(buildExplanation).join(" ");
};

const FilterConditionModal: React.FC<FilterConditionModalProps> = ({
  componentKey,
  visible,
  onCancel,
  onConfirm,
  initialConditions = [],
  initialFieldConfigs = [],
}) => {
  const [form] = Form.useForm();
  const [conditions, setConditions] = useState<FilterCondition[]>([]);
  const [sqlPreview, setSqlPreview] = useState<string>("");
  const [plainText, setPlainText] = useState<string>("");
  const prevVisibleRef = useRef(visible);

  // 初始化条件
  useEffect(() => {
    if (visible && !prevVisibleRef.current) {
      if (initialConditions.length > 0) {
        setConditions(initialConditions);
      } else {
        const defaultCondition: FilterCondition = {
          id: `condition-${Date.now()}-${Math.random()
            .toString(36)
            .substr(2, 9)}`,
          logicalConnectionWord: "AND",
          field: "id",
          condition: "=",
          value: "",
        };
        setConditions([defaultCondition]);
      }
    }
    prevVisibleRef.current = visible;
  }, [visible, initialConditions]);

  // 条件变化时更新SQL预览
  useEffect(() => {
    const sql = generateSQL(conditions);
    setSqlPreview(sql);
    const text = generatePlainText(conditions);
    setPlainText(text);
  }, [conditions]);

  // 创建新条件
  const createCondition = (): FilterCondition => {
    return {
      id: `condition-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      logicalConnectionWord: "AND",
      field: "customer_name",
      condition: "=",
      value: "",
    };
  };

  // 添加顶层条件
  const addCondition = () => {
    setConditions([...conditions, createCondition()]);
  };

  // 提交表单
  const handleSubmit = () => {
    onConfirm(conditions);
  };

  const { Panel } = Collapse;

  const viewMenuItems: MenuProps["items"] = [
    {
      key: "1",
      label: (
        <div style={{ display: "flex", alignItems: "center" }}>
          <FilterOutlined style={{ color: "#1890ff", marginRight: "8px" }} />
          <span style={{ fontWeight: "bold", fontSize: "18px" }}>条件过滤</span>
        </div>
      ),
    },
    {
      key: "2",
      label: (
        <div style={{ display: "flex", alignItems: "center" }}>
          <SettingOutlined style={{ color: "#1890ff", marginRight: "8px" }} />
          <span style={{ fontWeight: "bold", fontSize: "18px" }}>字段配置</span>
        </div>
      ),
    },
  ];

  const [currentViewTitle, setCurrentViewTitle] = useState<React.ReactNode>(
    viewMenuItems[0] && "label" in viewMenuItems[0]
      ? viewMenuItems[0].label
      : ""
  );

  /**
   * 配置视图大小
   */
  const [viewSize, setViewSize] = useState<(number | string)[]>(["100%", "0"]);

  const [fieldConfigForm] = Form.useForm();
  const [fieldConfigs, setFieldConfigs] = useState<FieldConfig[]>([]);

  useEffect(() => {
    if (initialFieldConfigs.length > 0) {
      setFieldConfigs(initialFieldConfigs);

      const fieldOptionsByFieldConfigs = fieldConfigs.map((fieldConfig) => {
        return {
          label: fieldConfig.fieldShowName,
          value: fieldConfig.field,
        };
      });
      // // 去重添加
      // const fieldOptionsByFieldConfigsSet = new Set(fieldOptionsByFieldConfigs.map(fieldOption => fieldOption.value));
      // FIELD_OPTIONS.push(...fieldOptionsByFieldConfigs.filter(fieldOption => !fieldOptionsByFieldConfigsSet.has(fieldOption.value)));
      FIELD_OPTIONS = fieldOptionsByFieldConfigs;
    }
  }, [initialFieldConfigs]);

  // useEffect(() => {
  //     if (fieldConfigs.length > 0) {
  //         setFieldConfigs(initialFieldConfigs);
  //
  //         const fieldOptionsByFieldConfigs = fieldConfigs.map(fieldConfig => {
  //             return {
  //                 "label": fieldConfig.fieldShowName,
  //                 "value": fieldConfig.field,
  //             }
  //         })
  //         // // 去重添加
  //         // const fieldOptionsByFieldConfigsSet = new Set(fieldOptionsByFieldConfigs.map(fieldOption => fieldOption.value));
  //         // FIELD_OPTIONS.push(...fieldOptionsByFieldConfigs.filter(fieldOption => !fieldOptionsByFieldConfigsSet.has(fieldOption.value)));
  //         FIELD_OPTIONS = fieldOptionsByFieldConfigs;
  //     }
  // }, [fieldConfigs]);

  // 创建新条件
  const createFieldConfig = (): FieldConfig => {
    return {
      id: `fieldConfig-${Date.now()}-${Math.random()
        .toString(36)
        .substr(2, 9)}`,
      disabled: false,
      field: "customer_name",
      fieldType: "varchar",
      fieldShowName: "客户名称",
      fieldComponent: null,
    };
  };

  // 添加顶层条件
  const addFieldConfig = () => {
    setFieldConfigs([...fieldConfigs, createFieldConfig()]);
    console.log("fieldConfigs: ", JSON.stringify(fieldConfigs));
  };

  const filterConditionViewCollapseItems: CollapseProps["items"] = [
    {
      key: "1",
      label: (
        <div style={{ display: "flex", alignItems: "center" }}>
          <EyeOutlined style={{ marginRight: "8px", color: "#1890ff" }} />{" "}
          SQL条件预览
        </div>
      ),
      children: (
        <Card size="small" style={{ marginBottom: "12px" }}>
          <div style={{ fontSize: "12px", color: "#666", marginBottom: "8px" }}>
            <Tag color="blue">WHERE</Tag> 子句
          </div>
          <Input.TextArea
            value={sqlPreview || "无有效条件"}
            readOnly
            style={{
              backgroundColor: "#fafafa",
              fontFamily: "monospace",
              fontSize: "14px",
              minHeight: "80px",
            }}
            placeholder="SQL条件将显示在这里..."
          />
        </Card>
      ),
    },
    {
      key: "2",
      label: (
        <div style={{ display: "flex", alignItems: "center" }}>
          <FileTextOutlined style={{ marginRight: "8px", color: "#52c41a" }} />{" "}
          条件解释{" "}
        </div>
      ),
      children: (
        <div>
          <div
            style={{ marginBottom: "16px", color: "#666", fontSize: "14px" }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "8px",
              }}
            >
              <InfoCircleOutlined
                style={{ marginRight: "8px", color: "#1890ff" }}
              />
              <p style={{ margin: 0 }}>
                编辑条件过滤规则，支持普通字段和JSON路径（如：data.name 或
                users[*].name）
              </p>
            </div>
            <div style={{ marginLeft: "24px" }}>
              <p style={{ margin: 0 }}>
                • 点击"添加条件"创建新条件，条件之间默认是"并且"关系
              </p>
              <p style={{ margin: 0 }}>
                • 点击"子条件"按钮为当前条件添加嵌套条件
              </p>
              <p style={{ margin: 0 }}>• 使用层级指示器可以展开/收起子条件</p>
              <p style={{ margin: 0 }}>
                • JSON字段支持对象属性访问和数组元素过滤
              </p>
            </div>
          </div>

          <Divider style={{ margin: "16px 0" }} />
          <Card size="small">
            <div
              style={{
                padding: "12px",
                backgroundColor: "#f9fff5",
                border: "1px solid #e6f7ff",
                borderRadius: "6px",
                fontSize: "14px",
                lineHeight: "1.6",
              }}
            >
              {plainText}
            </div>
          </Card>
        </div>
      ),
    },
    {
      key: "3",
      label: (
        <div style={{ display: "flex", alignItems: "center" }}>
          <FileSearchOutlined
            style={{ marginRight: "8px", color: "#e483be" }}
          />{" "}
          常用场景{" "}
        </div>
      ),
      children: (
        <Card size="small">
          <Row>
            <Col span={22}>
              <div
                style={{ fontSize: "12px", color: "#666", marginBottom: "8px" }}
              >
                <Tag color="blue">WHERE</Tag> 子句
              </div>
            </Col>
            <Col span={1} offset={1}>
              <Checkbox
                className={"ml-2"}
                checked={true}
                onChange={(e) => {}}
                value={true}
              ></Checkbox>
            </Col>
          </Row>
          <div
            style={{
              padding: "12px",
              backgroundColor: "#f9fff5",
              border: "1px solid #e6f7ff",
              borderRadius: "6px",
              fontSize: "14px",
              lineHeight: "1.6",
            }}
          >
            {plainText}
          </div>
        </Card>
      ),
    },
  ];

  const fieldConfigViewCollapseItems: CollapseProps["items"] = [
    {
      key: "3",
      label: (
        <div style={{ display: "flex", alignItems: "center" }}>
          <FileTextOutlined style={{ marginRight: "8px", color: "#52c41a" }} />{" "}
          使用说明{" "}
        </div>
      ),
      children: (
        <div style={{ marginBottom: "16px", color: "#666", fontSize: "14px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "8px",
            }}
          >
            <InfoCircleOutlined
              style={{ marginRight: "8px", color: "#1890ff" }}
            />
            <p style={{ margin: 0 }}>
              字段定义，支持普通字段和JSON格式字段（如：
              {`data->'address'->>'city' 或 data#>>'{address, zipcode}' 或 jsonb_array_length(data->'hobbies') 或 jsonb_array_elements(u.data->'hobbies') 等。`}
              ）
            </p>
          </div>
          <div style={{ marginLeft: "24px" }}>
            <p style={{ margin: 0 }}>• 字段名称，即过滤条件的显示名称。</p>
            <p style={{ margin: 0 }}>• 字段，指的是数据库中的字段。</p>
            <p style={{ margin: 0 }}>• 字段类型，指的是数据库中的字段类型。</p>
            <p style={{ margin: 0 }}>
              • 字段组件，采用ant-design的表单组件，因此属性配置可参考官方文档。
            </p>
          </div>
        </div>
      ),
    },
  ];

  return (
    <Modal
      title={
        <Dropdown
          menu={{
            items: viewMenuItems,
            selectable: true,
            defaultSelectedKeys: ["1"],
            onSelect: (e) => {
              const selectedItem = viewMenuItems.find(
                (item) => item && item.key === e.key
              );
              if (selectedItem && "label" in selectedItem) {
                setCurrentViewTitle(selectedItem.label);
              }
              if (
                selectedItem &&
                "key" in selectedItem &&
                selectedItem.key === "1"
              ) {
                setViewSize(["100%", "0"]);
              } else {
                setViewSize(["0", "100%"]);
              }
            },
          }}
        >
          <a onClick={(e) => e.preventDefault()}>
            {/*<div style={{ display: 'flex', alignItems: 'center' }}>
                            <FilterOutlined style={{ color: '#1890ff', marginRight: '8px' }} />
                            <span style={{ fontWeight: 'bold', fontSize: '18px' }}>条件过滤</span>
                        </div>*/}
            {currentViewTitle}
          </a>
        </Dropdown>
      }
      centered={true}
      open={visible}
      onCancel={onCancel}
      onOk={handleSubmit}
      width={1000}
      okText="应用条件"
      cancelText="取消"
      okButtonProps={{
        icon: <CheckOutlined />,
        style: { backgroundColor: "#1890ff", borderColor: "#1890ff" },
      }}
      cancelButtonProps={{
        icon: <MyIcon iconName="nova-guanbi" />,
      }}
      footer={(_, { OkBtn, CancelBtn }) => (
        <>
          <CancelBtn />
          {viewSize[0] === "0" && (
            <Button
              onClick={() => {
                if (fieldConfigs.length > 0) {
                  setFieldConfigs(initialFieldConfigs);

                  const fieldOptionsByFieldConfigs = fieldConfigs.map(
                    (fieldConfig) => {
                      return {
                        label: fieldConfig.fieldShowName,
                        value: fieldConfig.field,
                      };
                    }
                  );
                  // 去重添加
                  // const fieldOptionsByFieldConfigsSet = new Set(fieldOptionsByFieldConfigs.map(fieldOption => fieldOption.value));
                  // FIELD_OPTIONS.push(...fieldOptionsByFieldConfigs.filter(fieldOption => !fieldOptionsByFieldConfigsSet.has(fieldOption.value)));
                  // FIELD_OPTIONS = fieldOptionsByFieldConfigs;
                  const fieldOptionsValueList = FIELD_OPTIONS.map(
                    (fieldOption) => fieldOption.value
                  );
                  FIELD_OPTIONS = [
                    ...FIELD_OPTIONS,
                    ...fieldOptionsByFieldConfigs.filter(
                      (fieldOption) =>
                        !fieldOptionsValueList.includes(fieldOption.value)
                    ),
                  ];
                }
              }}
              color="primary"
              variant={"dashed"}
            >
              <MyIcon iconName="nova-baocuncaogao" />
              应用字段
            </Button>
          )}
          {viewSize[1] === "0" && (
            <Button color="primary" variant={"dashed"}>
              <MyIcon iconName="nova-baocuncaogao" />
              持久化场景
            </Button>
          )}
          <OkBtn />
        </>
      )}
    >
      <Splitter
        layout="horizontal"
        onResize={(size: number[]) => setViewSize(size)}
        style={{ boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)", maxHeight: "600px" }}
      >
        <Splitter.Panel
          collapsible={{ start: true, end: true, showCollapsibleIcon: true }}
          defaultSize="100%"
          min="0"
          max="100%"
          size={viewSize[0]}
        >
          <Form form={form} layout="vertical">
            {/*条件列表 - 添加滚动条*/}
            <div
              style={{
                marginBottom: "20px",
                maxHeight: "400px",
                overflowY: "auto",
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #f0f0f0",
                backgroundColor: "#fafafa",
              }}
            >
              {conditions.map((condition) => (
                <ConditionItem
                  key={condition.id}
                  condition={condition}
                  conditions={conditions}
                  setConditions={setConditions}
                  depth={0}
                />
              ))}
            </div>

            {/*添加条件按钮*/}
            <Form.Item style={{ marginTop: "16px" }}>
              <Button
                type="primary"
                icon={<PlusCircleOutlined />}
                onClick={addCondition}
                block
                style={{
                  backgroundColor: "#52c41a",
                  borderColor: "#52c41a",
                  borderRadius: "8px",
                }}
              >
                添加条件
              </Button>
            </Form.Item>

            <Divider style={{ margin: "24px 0 16px 0" }} />
          </Form>

          {/*条件预览区域*/}
          <Collapse
            bordered={false}
            ghost
            style={{
              margin: 0,
              padding: 0,
              maxHeight: "400px",
              overflowY: "auto",
            }}
            items={filterConditionViewCollapseItems}
            defaultActiveKey={["1"]}
          ></Collapse>
        </Splitter.Panel>

        <Splitter.Panel
          collapsible={{ start: true, end: true, showCollapsibleIcon: true }}
          defaultSize="0"
          min="0"
          max="100%"
          size={viewSize[1]}
        >
          <Form form={fieldConfigForm} layout="vertical">
            <div
              style={{
                marginBottom: "20px",
                maxHeight: "400px",
                overflowY: "auto",
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #f0f0f0",
                backgroundColor: "#fafafa",
              }}
            >
              {fieldConfigs.map((fieldConfig, index) => (
                <FieldConfigItem
                  key={fieldConfig.id}
                  fieldConfigIndex={index}
                  fieldConfig={fieldConfig}
                  fieldConfigs={fieldConfigs}
                  setFieldConfigs={setFieldConfigs}
                />
              ))}
            </div>

            <Form.Item style={{ marginTop: "16px" }}>
              <Button
                type="primary"
                icon={<PlusCircleOutlined />}
                onClick={addFieldConfig}
                block
                style={{
                  backgroundColor: "#52c41a",
                  borderColor: "#52c41a",
                  borderRadius: "8px",
                }}
              >
                添加字段定义
              </Button>
            </Form.Item>
          </Form>

          <Collapse
            bordered={false}
            ghost
            style={{
              margin: 0,
              padding: 0,
              maxHeight: "400px",
              overflowY: "auto",
            }}
            items={fieldConfigViewCollapseItems}
            defaultActiveKey={["3"]}
          ></Collapse>
        </Splitter.Panel>
      </Splitter>
    </Modal>

    /*<Modal
            title={<p className={'font-bold'}>上下文类型配置</p>}
            closable={{ 'aria-label': 'Custom Close Button' }}
            open={isCurrentContextSourceTypeModalOpen}
            onOk={handleCurrentContextSourceTypeModalOk}
            onCancel={handleCurrentContextSourceTypeModalCancel}
            okText={"确定"}
            cancelText={"取消"}
        >
        </Modal>*/
  );
};

export default FilterConditionModal;
