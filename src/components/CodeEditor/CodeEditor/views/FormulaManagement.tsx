import {
  Button,
  Card,
  Col,
  Collapse,
  Form,
  Input,
  message,
  Modal,
  notification,
  Row,
  Select,
  Space,
  Table,
  TableColumnsType,
  TableProps,
  Tabs,
  Tag,
} from "antd";
import React, { useEffect, useRef, useState } from "react";
import ModalInputValues, {
  ModalInputValuesProps,
} from "../widgets/ModalInputValues";

import MyIcon from "@/components/MyIcon";
import { FormListFieldData } from "antd/lib";
import { CommonCustomComponentProps } from "../../CustomComponent/views/CommonCustomComponent";
import {
  CommonCustomComponentConfig,
  CommonCustomComponentConfigRef,
} from "../../CustomComponent/views/CommonCustomComponentConfig";
import FilterConditionModal from "../../FilterConditions/views/FilterConditionModal";
import {
  CustomCompletions,
  CustomFormula,
  FilterCondition,
} from "../scripts/common/base";

interface DataType {
  key: React.Key;
  id?: string;
  formulaName: string; // 公式名称
  formulaType: string;
  language: string; // 语言
  componentConfig: ModalInputValuesProps | null; // 组件配置
  completionConfig: CustomCompletions | null; // 补全配置
}

const data: DataType[] = [
  {
    key: "1",
    formulaName: "John Brown",
    formulaType: "function",
    language: "javascript",
    componentConfig: {
      pluginKey: "getUserInfoByWorkNoOrName",
      pluginName: "获取人员信息",
      components: [
        {
          componentKey: "aaa",
          componentType: "Input",
          componentName: "username",
          componentLabel: "用户名",
          componentProps: {
            placeholder: "请输入用户名",
          },
          componentFormItemProps: {
            rules: [{ required: true, message: "请选择选项" }],
          },
        },
        {
          componentKey: "bbb",
          componentType: "Select",
          componentName: "options",
          componentLabel: "选项",
          componentProps: {
            options: [
              { label: "选项1", value: "1" },
              { label: "选项2", value: "2" },
            ],
          },
        },
        {
          componentKey: "ccc",
          componentType: "DatePicker",
          componentName: "date",
          componentLabel: "日期",
          componentProps: {
            placeholder: "请选择日期",
            format: "YYYY-MM-DD",
            showTime: true,
          },
        },
      ],
    },
    completionConfig: {
      language: "java",
      scope: ["*"],
      key: "method-comment",
      label: "$java-method-comment",
      displayLabel: "Method Comment",
      type: "text",
      info: "方法注释模板",
      detail: "Java方法注释模板",
      apply:
        "/**\n * ${methodDescription}\n * \n * @param ${paramName} ${paramDescription}\n * @return ${returnDescription}\n * @throws ${exceptionType} ${exceptionDescription}\n */",
      helpInfo: "Java方法注释模板",
    },
  },
  {
    key: "2",
    formulaName: "Jim Green",
    formulaType: "variable",
    language: "tsx",
    componentConfig: null,
    completionConfig: null,
  },
  {
    key: "3",
    formulaName: "Joe Black",
    formulaType: "commonScrpit",
    language: "typescript",
    componentConfig: null,
    completionConfig: null,
  },
  {
    key: "4",
    formulaName: "Disabled User",
    formulaType: "function",
    language: "java",
    componentConfig: null,
    completionConfig: null,
  },
  {
    key: "5",
    formulaName: "Disabled User",
    formulaType: "function",
    language: "html",
    componentConfig: null,
    completionConfig: null,
  },
];

// 组件配置项
const ComponentConfigItem: React.FC<{
  component: CommonCustomComponentProps;
  index: number;
  onUpdate: (index: number, newProps: CommonCustomComponentProps) => void;
  onDelete: (index: number) => void;
}> = ({ component, index, onUpdate, onDelete }) => {
  // 为每个组件创建独立的 ref
  const componentRef = useRef<CommonCustomComponentConfigRef>(null);

  // 使用 useEffect 监听组件数据变化
  useEffect(() => {
    if (component && componentRef.current) {
      componentRef.current.setNewCommonCustomComponentProps(component);
    }
  }, [component]); // 只有当 component 变化时才重新初始化

  return (
    <>
      <CommonCustomComponentConfig
        ref={componentRef}
        componentNo={index + 1}
        setCommonCustomComponentProps={(newProps) => {
          onUpdate(index, newProps);
        }}
        extendOperationsComponent={
          <Button
            ghost
            danger={true}
            size="small"
            style={{ width: "20%", marginLeft: "auto", marginRight: "5px" }}
            onClick={() => onDelete(index)}
          >
            删除
          </Button>
        }
      />
    </>
  );
};

// rowSelection object indicates the need for row selection
const rowSelection: TableProps<DataType>["rowSelection"] = {
  onChange: (selectedRowKeys: React.Key[], selectedRows: DataType[]) => {
    console.log(
      `selectedRowKeys: ${selectedRowKeys}`,
      "selectedRows: ",
      selectedRows
    );
  },
  getCheckboxProps: (record: DataType) => ({
    disabled: record.formulaName === "Disabled User", // Column configuration not to be checked
    name: record.formulaName,
  }),
};

export interface FormulaManagementProps {
  getCustomFormulaPageInfoByFilterConditions?: Function;
  insertCustomFormula?: Function;
  updateCustomFormula?: Function;
}

const FormulaManagement: React.FC<FormulaManagementProps> = ({
  getCustomFormulaPageInfoByFilterConditions,
  insertCustomFormula,
  updateCustomFormula,
}) => {
  const defaultPageSize = 3;

  // 分页结果总数
  const [total, setTotal] = useState(0);

  // 当前页码
  const [currentPage, setCurrentPage] = useState(1);

  // 当前过滤条件列表
  const [currentFilterConditionList, setCurrentFilterConditionList] = useState<
    FilterCondition[]
  >([]);

  // 表格数据
  const [tableData, setTableData] = useState<DataType[]>(data);

  // 模态框状态
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [form] = Form.useForm();

  // 公式类型选项
  const formulaTypeOptions = [
    { label: "函数", value: "function" },
    { label: "变量", value: "variable" },
    { label: "脚本", value: "commonScrpit" },
  ];

  // 语言选项
  const languageOptions = [
    { label: "JavaScript", value: "javascript" },
    { label: "Java", value: "java" },
    { label: "TypeScript", value: "typescript" },
    { label: "TSX", value: "tsx" },
    { label: "HTML", value: "html" },
  ];

  // 组件类型选项
  const componentTypeOptions = [
    { label: "Cascader", value: "Cascader" },
    { label: "Checkbox", value: "Checkbox" },
    { label: "ColorPicker", value: "ColorPicker" },
    { label: "DatePicker", value: "DatePicker" },
    { label: "Input", value: "Input" },
    { label: "InputNumber", value: "InputNumber" },
    { label: "Mentions", value: "Mentions" },
    { label: "Radio", value: "Radio" },
    { label: "Rate", value: "Rate" },
    { label: "Select", value: "Select" },
    { label: "Slider", value: "Slider" },
    { label: "Switch", value: "Switch" },
    { label: "Transfer", value: "Transfer" },
    { label: "Tree", value: "Tree" },
    { label: "TreeSelect", value: "TreeSelect" },
    { label: "Upload", value: "Upload" },
  ];

  // 补全类型选项
  const completionTypeOptions = [
    { label: "类", value: "class" },
    { label: "常量", value: "constant" },
    { label: "枚举", value: "enum" },
    { label: "函数", value: "function" },
    { label: "接口", value: "interface" },
    { label: "关键字", value: "keyword" },
    { label: "方法", value: "method" },
    { label: "命名空间", value: "namespace" },
    { label: "属性", value: "property" },
    { label: "文本", value: "text" },
    { label: "类型", value: "type" },
    { label: "变量", value: "variable" },
  ];

  // 组件配置
  const [componentConfig, setComponentConfig] = useState<ModalInputValuesProps>(
    {
      pluginKey: "",
      pluginName: "",
      components: [],
    }
  );
  // 补全配置
  const [completionConfig, setCompletionConfig] = useState<CustomCompletions>({
    language: "javascript",
    scope: ["*"],
    key: "",
    label: "",
    displayLabel: "",
    type: "function",
    info: "",
    detail: "",
    apply: "",
    helpInfo: "",
  });

  // 错误信息状态
  const [componentPropsError, setComponentPropsError] = useState<string>("");

  const changeCustomFormulaPageInfoByFilterConditions = (
    filterConditionList: FilterCondition[]
  ) => {
    if (getCustomFormulaPageInfoByFilterConditions) {
      getCustomFormulaPageInfoByFilterConditions({
        page: currentPage,
        size: defaultPageSize,
        filterConditionList: filterConditionList,
      }).then((response: any) => {
        setTotal(response?.data?.total ?? 0);
        // 实际项目中应该更新表格数据
        setTableData(response?.data?.list || []);
      });
    } else {
      notification.warning({
        message: "获取自定义公式分页数据受限",
        description: "没有配置获取自定义公式分页数据的函数！",
        placement: "topRight",
        duration: 3,
      });
    }
  };

  // 当前过滤条件对话框
  const [isFilterConditionModalOpen, setIsFilterConditionModalOpen] =
    useState(false);
  const showFilterConditionModal = () => {
    setIsFilterConditionModalOpen(true);
  };
  const handleFilterConditionModalConfirm = () => {
    setIsFilterConditionModalOpen(false);
  };
  const handleFilterConditionModalCancel = () => {
    setIsFilterConditionModalOpen(false);
  };

  // 打开新增公式模态框
  const handleAdd = () => {
    setIsEditMode(false);
    form.resetFields();

    // 重置组件配置
    setComponentConfig({
      pluginKey: `plugin_${Date.now()}`,
      pluginName: "",
      components: [],
    });

    // 重置补全配置
    setCompletionConfig({
      language: "javascript",
      scope: ["*"],
      key: `key_${Date.now()}`,
      label: "",
      displayLabel: "",
      type: "function",
      info: "",
      detail: "",
      apply: "",
      helpInfo: "",
    });

    setIsModalVisible(true);
  };

  // 打开编辑公式模态框
  const handleEdit = (record: DataType) => {
    setIsEditMode(true);

    // 初始化表单字段
    form.setFieldsValue({
      id: record.id,
      formulaName: record.formulaName,
      formulaType: record.formulaType,
      language: record.language,
      // formula: record.completionConfig?.apply || '',
    });

    // 初始化组件配置
    if (record.componentConfig) {
      setComponentConfig(record.componentConfig);
    } else {
      setComponentConfig({
        pluginKey: `plugin_${Date.now()}`,
        pluginName: record.formulaName,
        components: [],
      });
    }

    // 初始化补全配置
    if (record.completionConfig) {
      setCompletionConfig(record.completionConfig);
    } else {
      setCompletionConfig({
        language: record.language,
        scope: ["*"],
        key: `key_${Date.now()}`,
        label: `$${record.language}-${record.formulaName}`,
        displayLabel: record.formulaName,
        type: record.formulaType,
        info: record.formulaName,
        detail: record.formulaName,
        apply: "",
        helpInfo: record.formulaName,
      });
    }

    setIsModalVisible(true);
  };

  // 关闭模态框
  const handleCancel = () => {
    setIsModalVisible(false);
  };

  // 验证JSON格式
  const validateJson = (jsonStr: string): boolean => {
    if (!jsonStr.trim()) {
      return true;
    }

    try {
      JSON.parse(jsonStr);
      setComponentPropsError("");
      return true;
    } catch (error) {
      setComponentPropsError("JSON格式错误");
      return false;
    }
  };

  // 提交表单
  const handleSubmit = () => {
    form
      .validateFields()
      .then((values) => {
        // 更新补全配置的apply字段
        const updatedCompletionConfig = {
          ...completionConfig,
          apply: values.formula,
        };

        // 创建最终的组件配置
        const finalComponentConfig: ModalInputValuesProps | null =
          componentConfig.components && componentConfig.components.length > 0
            ? {
                pluginKey: componentConfig.pluginKey,
                pluginName: componentConfig.pluginName,
                components: componentConfig.components,
              }
            : null;

        // 创建最终的补全配置
        const finalCompletionConfig: CustomCompletions | null = {
          ...updatedCompletionConfig,
          language: values.language,
          key: updatedCompletionConfig.key || `key_${Date.now()}`,
          label:
            updatedCompletionConfig.label ||
            `$${values.language}-${values.formulaName}`,
          displayLabel:
            updatedCompletionConfig.displayLabel || values.formulaName,
          type: updatedCompletionConfig.type || values.formulaType,
          info: updatedCompletionConfig.info || values.formulaName,
          detail: updatedCompletionConfig.detail || values.formulaName,
          helpInfo: updatedCompletionConfig.helpInfo || values.formulaName,
        };

        const formulaData: CustomFormula = {
          id: values.id ? values.id : null,
          formulaName: values.formulaName as string,
          formulaType: values.formulaType as string,
          language: values.language as string, // 确保类型转换
          methodName: finalComponentConfig?.pluginName as string, // 确保类型转换
          scriptContent: values.scriptContent as string, // 确保类型转换
          componentConfig: finalComponentConfig
            ? finalComponentConfig
            : {
                pluginKey: "",
                pluginName: "",
                components: [],
              },
          completionConfig: finalCompletionConfig,
        };

        if (isEditMode) {
          // 更新公式
          if (updateCustomFormula) {
            updateCustomFormula(formulaData)
              .then((response: any) => {
                message.success(response?.message || "公式更新成功");
                // 更新表格数据
                setTableData(
                  tableData.map((item) => {
                    if (item.formulaName === values.formulaName) {
                      return {
                        ...item,
                        id: values?.id,
                        formulaName: values.formulaName,
                        formulaType: values.formulaType,
                        language: values.language,
                        methodName: finalComponentConfig?.pluginName as string, // 确保类型转换
                        scriptContent: values.scriptContent,
                        componentConfig: finalComponentConfig,
                        completionConfig: finalCompletionConfig,
                      };
                    }
                    return item;
                  })
                );
                setIsModalVisible(false);
              })
              .catch((error: any) => {
                message.error("公式更新失败");
                console.error("更新公式失败:", error);
              });
          } else {
            notification.warning({
              message: "更新自定义公式数据受限",
              description: "没有配置更新自定义公式数据的函数！",
              placement: "topRight",
              duration: 3,
            });
          }
        } else {
          // 新增公式
          if (insertCustomFormula) {
            insertCustomFormula(formulaData)
              .then((response: any) => {
                message.success(response?.message || "公式新增成功");
                // 添加到表格数据
                const newItem = {
                  key: Date.now().toString(),
                  formulaName: values.formulaName,
                  formulaType: values.formulaType,
                  language: values.language, // 确保类型转换
                  methodName: finalComponentConfig?.pluginName as string, // 确保类型转换
                  scriptContent: values.scriptContent,
                  componentConfig: finalComponentConfig,
                  completionConfig: finalCompletionConfig,
                };
                setTableData([...tableData, newItem]);
                setIsModalVisible(false);
              })
              .catch((error: any) => {
                message.error("公式新增失败");
                console.error("新增公式失败:", error);
              });
          } else {
            notification.warning({
              message: "新增自定义公式数据受限",
              description: "没有配置新增自定义公式数据的函数！",
              placement: "topRight",
              duration: 3,
            });
          }
        }

        console.log("公式数据:", formulaData);
      })
      .catch((info) => {
        console.log("表单验证失败:", info);
      });
  };

  const columns: TableColumnsType<DataType> = [
    {
      title: "公式名称",
      dataIndex: "formulaName",
      minWidth: 150,
      fixed: "left",
      render: (formulaName: string) => {
        const presetColors = [
          "blue",
          "purple",
          "cyan",
          "green",
          "magenta",
          "red",
          "volcano",
          "orange",
          "gold",
          "lime",
        ];
        const color =
          presetColors[Math.floor(Math.random() * presetColors.length)];
        return <Tag color={color}>{formulaName}</Tag>;
      },
    },
    {
      title: "公式类型",
      dataIndex: "formulaType",
      minWidth: 100,
      render: (value: string) => {
        if (value === "function") {
          return <span className={"text-blue-500"}>{"函数"}</span>;
        } else if (value === "variable") {
          return <span className={"text-green-500"}>{"变量"}</span>;
        } else if (value === "commonScrpit") {
          return <span className={"text-yellow-500"}>{"脚本"}</span>;
        }
        return value;
      },
    },
    {
      title: "语言",
      dataIndex: "language",
      minWidth: 100,
      render: (value: string) => {
        if (value === "javascript") {
          return (
            <div>
              <MyIcon iconName="icon-javascript" />
              <span className={"text-blue-500 ml-1"}>{value}</span>
            </div>
          );
        } else if (value === "java") {
          return (
            <div>
              <MyIcon iconName="icon-java" />
              <span className={"text-blue-500 ml-1"}>{value}</span>
            </div>
          );
        } else if (value === "typescript") {
          return (
            <div>
              <MyIcon iconName="nova-ts" />
              <span className={"text-blue-500 ml-1"}>{value}</span>
            </div>
          );
        } else if (value === "tsx") {
          return (
            <div>
              <MyIcon iconName="nova-FileTsx" />
              <span className={"text-blue-500 ml-1"}>{value}</span>
            </div>
          );
        } else if (value === "html") {
          return (
            <div>
              <MyIcon iconName="nova-html" />
              <span className={"text-blue-500 ml-1"}>{value}</span>
            </div>
          );
        }
        return value;
      },
    },
    {
      title: "组件配置",
      dataIndex: "componentConfig",
      minWidth: 200,
      render: (componentConfig: ModalInputValuesProps | null) => {
        if (componentConfig) {
          return <ModalInputValues {...componentConfig} />;
        } else {
          return <span className={"text-gray-500"}>无</span>;
        }
      },
    },
    {
      title: "补全配置",
      dataIndex: "completionConfig",
      minWidth: 500,
      render: (completionConfig: CustomCompletions | null) => {
        if (completionConfig) {
          return (
            <Collapse
              accordion
              items={[
                {
                  key: "1",
                  label: (
                    <span>
                      {completionConfig?.info +
                        "【" +
                        (completionConfig?.displayLabel || "效果展示") +
                        "】"}
                    </span>
                  ),
                  children: <pre>{completionConfig?.apply}</pre>,
                },
              ]}
            />
          );
        } else {
          return <span className={"text-gray-500"}>无</span>;
        }
      },
    },
    {
      title: "操作",
      minWidth: 100,
      fixed: "right",
      render: (_, record: DataType) => {
        return (
          <>
            <Button
              color="primary"
              variant="link"
              onClick={() => handleEdit(record)}
            >
              编辑
            </Button>
            <Button color="danger" variant="link">
              删除
            </Button>
          </>
        );
      },
    },
  ];

  return (
    <>
      <Card
        title={
          <span className={"text-2xl font-bold text-blue-500"}>公式管理</span>
        }
        extra={
          <>
            <Button onClick={showFilterConditionModal}>
              筛选
              <MyIcon iconName="nova-a-guangqi_guolv11x" />
            </Button>
            <Button>系统默认公式</Button>
            <Button type="primary" onClick={handleAdd}>
              新增公式
            </Button>
          </>
        }
      >
        <Table<DataType>
          scroll={{ x: "100%" }}
          tableLayout={"auto"}
          columns={columns}
          dataSource={tableData}
          rowSelection={rowSelection}
          pagination={{
            total: total,
            current: currentPage,
            pageSize: defaultPageSize,
            showSizeChanger: true,
            pageSizeOptions: ["3", "5", "10", "20", "50", "100"],
            showTotal: (total, range) => `共 ${total} 条数据`,
            onChange: (page: number, pageSize: number) => {
              setCurrentPage(page);
              changeCustomFormulaPageInfoByFilterConditions(
                currentFilterConditionList
              );
            },
          }}
        />
      </Card>

      {/*过滤条件*/}
      <FilterConditionModal
        componentKey={"ContextSourceConfig"}
        visible={isFilterConditionModalOpen}
        onCancel={handleFilterConditionModalCancel}
        onConfirm={(filterConditionList: FilterCondition[]) => {
          setCurrentFilterConditionList(filterConditionList);
          changeCustomFormulaPageInfoByFilterConditions(filterConditionList);
          handleFilterConditionModalConfirm();
        }}
      />

      {/*新增/编辑公式模态框*/}
      <Modal
        title={isEditMode ? "编辑公式" : "新增公式"}
        open={isModalVisible}
        onOk={handleSubmit}
        onCancel={handleCancel}
        okText={"确定"}
        cancelText={"取消"}
        centered={true}
        width={1000}
      >
        <Form
          form={form}
          layout="vertical"
          initialValues={{
            formulaType: "function",
            language: "javascript",
          }}
        >
          <Tabs
            defaultActiveKey="1"
            items={[
              {
                key: "1",
                label: "基础配置",
                children: (
                  <>
                    <Form.Item style={{ display: "none" }} name="id">
                      <Input size="small" />
                    </Form.Item>

                    <Form.Item
                      name="formulaName"
                      label="公式名称"
                      rules={[{ required: true, message: "请输入公式名称" }]}
                    >
                      <Input placeholder="请输入公式名称" />
                    </Form.Item>

                    <Form.Item
                      name="formulaType"
                      label="公式类型"
                      rules={[{ required: true, message: "请选择公式类型" }]}
                    >
                      <Select
                        options={formulaTypeOptions}
                        placeholder="请选择公式类型"
                      />
                    </Form.Item>

                    <Form.Item
                      name="language"
                      label="语言"
                      rules={[{ required: true, message: "请选择语言" }]}
                    >
                      <Select
                        options={languageOptions}
                        placeholder="请选择语言"
                        onChange={(value) => {
                          setCompletionConfig((prev) => ({
                            ...prev,
                            language: value,
                          }));
                        }}
                      />
                    </Form.Item>

                    <Form.Item
                      name="scriptContent"
                      label="脚本内容"
                      rules={[{ required: false, message: "请输入脚本内容" }]}
                    >
                      <Input.TextArea rows={4} placeholder="请输入脚本内容" />
                    </Form.Item>

                    {/*<Form.Item
                                              name="formula"
                                              label="公式内容"
                                              rules={[{ required: true, message: '请输入公式内容' }]}
                                          >
                                                <Input.TextArea rows={4} placeholder="请输入公式内容" />
                                          </Form.Item>*/}
                  </>
                ),
              },
              {
                key: "2",
                label: "组件配置",
                children: (
                  <>
                    <Row gutter={[16, 0]} className={"overflow-auto h-[500px]"}>
                      <Col span={12}>
                        <Form.Item label="插件Key" extra="配置组件的基本信息">
                          <Input
                            placeholder="插件Key"
                            value={componentConfig.pluginKey}
                            onChange={(e) => {
                              setComponentConfig((prev) => ({
                                ...prev,
                                pluginKey: e.target.value,
                              }));
                            }}
                          />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item label="插件名称" extra="配置组件的基本信息">
                          <Input
                            placeholder="插件名称"
                            value={componentConfig.pluginName}
                            onChange={(e) => {
                              setComponentConfig((prev) => ({
                                ...prev,
                                pluginName: e.target.value,
                              }));
                            }}
                          />
                        </Form.Item>
                      </Col>

                      <Col span={24}>
                        <Form.List
                          name="components"
                          initialValue={componentConfig.components}
                        >
                          {(
                            fields: FormListFieldData[],
                            {
                              add,
                              remove,
                            }: {
                              add: () => void;
                              remove: (index: number) => void;
                            }
                          ) => (
                            <>
                              <Form.Item
                                label="组件列表"
                                extra="添加或删除组件配置"
                              >
                                {/*<Button
                                                        type="dashed"
                                                        onClick={() => {
                                                            add();
                                                            setComponentConfig(prev => ({
                                                                ...prev,
                                                                components: [...(prev.components || []), {
                                                                    componentType: 'Input',
                                                                    componentName: '',
                                                                    componentLabel: '',
                                                                    componentProps: {}
                                                                }]
                                                            }));
                                                        }}
                                                        block
                                                    >
                                                        添加组件
                                                    </Button>*/}
                                <Button
                                  type="dashed"
                                  onClick={() => {
                                    add();
                                    setComponentConfig((prev) => ({
                                      ...prev,
                                      components: [
                                        ...(prev.components || []),
                                        {
                                          componentType: "Input",
                                          componentName: "",
                                          componentLabel: "",
                                          componentProps: {},
                                          componentKey: `component_${Date.now()}_${Math.random()
                                            .toString(36)
                                            .substr(2, 9)}`, // 添加必需的componentKey
                                        },
                                      ],
                                    }));
                                  }}
                                  block
                                >
                                  添加组件
                                </Button>
                              </Form.Item>

                              <Form.Item
                                className={"overflow-auto h-[500px]"}
                                noStyle={true}
                              >
                                {fields.map((field, index) => (
                                  <div
                                    key={field.key}
                                    style={{
                                      marginBottom: 16,
                                      padding: 16,
                                      border: "1px solid #d9d9d9",
                                      borderRadius: 4,
                                    }}
                                  >
                                    <Row gutter={16}>
                                      {/*<Col span={1}>
                                                                                  <span className="text-gray-500 text-xl font-bold">
                                                                                    {index + 1}.
                                                                                  </span>
                                                                              </Col>*/}

                                      <Col span={24}>
                                        {componentConfig.components &&
                                          componentConfig.components[index] && (
                                            <ComponentConfigItem
                                              component={
                                                componentConfig.components[
                                                  index
                                                ]
                                              }
                                              index={index}
                                              onUpdate={(i, newProps) => {
                                                setComponentConfig((prev) => {
                                                  if (!prev.components)
                                                    return prev;
                                                  const newComponents = [
                                                    ...prev.components,
                                                  ];
                                                  if (newComponents[i]) {
                                                    newComponents[i] = newProps;
                                                  }
                                                  return {
                                                    ...prev,
                                                    components: newComponents,
                                                  };
                                                });
                                              }}
                                              onDelete={(i) => {
                                                remove(field.name);
                                                const newComponents = [
                                                  ...(componentConfig.components ||
                                                    []),
                                                ];
                                                newComponents.splice(i, 1);
                                                setComponentConfig((prev) => ({
                                                  ...prev,
                                                  components: newComponents,
                                                }));
                                              }}
                                            />
                                          )}
                                      </Col>
                                    </Row>

                                    {/*<Space direction="vertical" style={{ width: '100%' }}>
                                                                <Form.Item
                                                                    {...field}
                                                                    name={[field.name, 'componentType']}
                                                                    label="组件类型"
                                                                    rules={[{ required: true, message: '请选择组件类型' }]}
                                                                >
                                                                    <Select options={componentTypeOptions} placeholder="请选择组件类型" />
                                                                </Form.Item>

                                                                <Form.Item
                                                                    {...field}
                                                                    name={[field.name, 'componentName']}
                                                                    label="组件名称"
                                                                    rules={[{ required: true, message: '请输入组件名称' }]}
                                                                >
                                                                    <Input placeholder="请输入组件名称" />
                                                                </Form.Item>

                                                                <Form.Item
                                                                    {...field}
                                                                    name={[field.name, 'componentLabel']}
                                                                    label="组件标签"
                                                                    rules={[{ required: true, message: '请输入组件标签' }]}
                                                                >
                                                                    <Input placeholder="请输入组件标签" />
                                                                </Form.Item>

                                                                <Form.Item
                                                                    {...field}
                                                                    name={[field.name, 'componentProps']}
                                                                    label="组件属性"
                                                                    extra="使用JSON格式配置组件属性"
                                                                >
                                                                    <Input.TextArea
                                                                        rows={4}
                                                                        placeholder='{"placeholder": "请输入内容"}'
                                                                        onChange={(e) => {
                                                                            validateJson(e.target.value);
                                                                        }}
                                                                    />
                                                                    {componentPropsError && (
                                                                        <div className="text-red-500 text-xs mt-1">{componentPropsError}</div>
                                                                    )}
                                                                </Form.Item>

                                                                <Button
                                                                    onClick={() => {
                                                                        remove(field.name);
                                                                        const newComponents = [...(componentConfig.components || [])];
                                                                        newComponents.splice(index, 1);
                                                                        setComponentConfig(prev => ({
                                                                            ...prev,
                                                                            components: newComponents
                                                                        }));
                                                                    }}
                                                                >
                                                                    删除组件
                                                                </Button>
                                                            </Space>*/}
                                  </div>
                                ))}
                              </Form.Item>
                            </>
                          )}
                        </Form.List>
                      </Col>
                    </Row>
                  </>
                ),
              },
              {
                key: "3",
                label: "补全配置",
                children: (
                  <>
                    <Space direction="vertical" style={{ width: "100%" }}>
                      <Row
                        gutter={[16, 0]}
                        className={"overflow-auto h-[500px]"}
                      >
                        <Col span={24}>
                          <Form.Item label="补全内容">
                            <Input.TextArea
                              rows={2}
                              placeholder="补全到编辑器的内容"
                              value={completionConfig.apply}
                              onChange={(e) => {
                                setCompletionConfig((prev) => ({
                                  ...prev,
                                  apply: e.target.value,
                                }));
                              }}
                            />
                          </Form.Item>
                        </Col>

                        <Col span={24}>
                          <Form.Item label="帮助信息">
                            <Input.TextArea
                              rows={3}
                              placeholder="补全的帮助信息"
                              value={completionConfig.helpInfo}
                              onChange={(e) => {
                                setCompletionConfig((prev) => ({
                                  ...prev,
                                  helpInfo: e.target.value,
                                }));
                              }}
                            />
                          </Form.Item>
                        </Col>

                        <Col span={12}>
                          <Form.Item label="补全关键字">
                            <Input
                              placeholder="请输入补全关键字"
                              value={completionConfig.key}
                              onChange={(e) => {
                                setCompletionConfig((prev) => ({
                                  ...prev,
                                  key: e.target.value,
                                }));
                              }}
                            />
                          </Form.Item>
                        </Col>

                        <Col span={12}>
                          <Form.Item label="搜索标签">
                            <Input
                              placeholder="例如: $js-事件监听"
                              value={completionConfig.label}
                              onChange={(e) => {
                                setCompletionConfig((prev) => ({
                                  ...prev,
                                  label: e.target.value,
                                }));
                              }}
                            />
                          </Form.Item>
                        </Col>

                        <Col span={12}>
                          <Form.Item label="显示标签">
                            <Input
                              placeholder="补全时显示的标签"
                              value={completionConfig.displayLabel}
                              onChange={(e) => {
                                setCompletionConfig((prev) => ({
                                  ...prev,
                                  displayLabel: e.target.value,
                                }));
                              }}
                            />
                          </Form.Item>
                        </Col>

                        <Col span={12}>
                          <Form.Item label="补全类型">
                            <Select
                              options={completionTypeOptions}
                              placeholder="请选择补全类型"
                              value={completionConfig.type}
                              onChange={(value) => {
                                setCompletionConfig((prev) => ({
                                  ...prev,
                                  type: value,
                                }));
                              }}
                            />
                          </Form.Item>
                        </Col>

                        <Col span={12}>
                          <Form.Item label="补全提示信息">
                            <Input.TextArea
                              rows={2}
                              placeholder="补全时显示的简要信息"
                              value={completionConfig.info}
                              onChange={(e) => {
                                setCompletionConfig((prev) => ({
                                  ...prev,
                                  info: e.target.value,
                                }));
                              }}
                            />
                          </Form.Item>
                        </Col>

                        <Col span={12}>
                          <Form.Item label="详细描述">
                            <Input.TextArea
                              rows={2}
                              placeholder="补全时显示的详细描述"
                              value={completionConfig.detail}
                              onChange={(e) => {
                                setCompletionConfig((prev) => ({
                                  ...prev,
                                  detail: e.target.value,
                                }));
                              }}
                            />
                          </Form.Item>
                        </Col>

                        <Col span={12}>
                          <Form.Item label="语言">
                            <Input
                              placeholder="语言"
                              disabled={true}
                              value={completionConfig.language}
                              onChange={(e) => {
                                setCompletionConfig((prev) => ({
                                  ...prev,
                                  language: e.target.value,
                                }));
                              }}
                            />
                          </Form.Item>
                        </Col>

                        <Col span={12}>
                          <Form.Item
                            label="作用范围"
                            extra="使用逗号分隔多个范围，*表示所有范围"
                          >
                            <Input
                              placeholder="*"
                              value={completionConfig.scope.join(", ")}
                              onChange={(e) => {
                                setCompletionConfig((prev) => ({
                                  ...prev,
                                  scope: e.target.value
                                    .split(",")
                                    .map((s) => s.trim()),
                                }));
                              }}
                            />
                          </Form.Item>
                        </Col>
                      </Row>
                    </Space>
                  </>
                ),
              },
            ]}
          ></Tabs>
        </Form>
      </Modal>
    </>
  );
};

export default FormulaManagement;
