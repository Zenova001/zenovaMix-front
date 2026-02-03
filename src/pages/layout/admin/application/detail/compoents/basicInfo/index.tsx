import fieldApi from "@/api/methods/field";
import objectApi from "@/api/methods/object";
import CustomEmpty from "@/components/Empty";
import defaultField from "@/const/field";
import { PlusSquareOutlined, SaveOutlined } from "@ant-design/icons";
import {
  ModalForm,
  ProCard,
  ProForm,
  ProFormDependency,
  ProFormDigit,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-components";
import { useLocation, useModel } from "@umijs/max";
import {
  Button,
  Card,
  Col,
  Form,
  Input,
  message,
  Modal,
  Row,
  Select,
} from "antd";
import React, { useEffect, useState } from "react";
// 类型定义
interface HrupInfo {
  hrupId: string;
  hrupName: string;
  hrupImg: string;
  hrupType: string;
}

interface ContextSourceItem {
  tenantId: number;
  sourceName: string;
  sourceClass: string;
  sourceInstanceTable: string;
  sourceId: string;
  sourcePath: string;
  sourceObject: Record<string, any>;
  templateToInstance: boolean;
  templateDefinitionInstanceFormula: boolean;
}

interface SubjectTemplate {
  codeName: string;
  codeId: string;
  executionType: string;
  executeMethodName: string;
  scriptStr: string;
  scriptPrefixStr: string;
  scriptSuffixStr: string;
  codeDescription: string;
  creator: HrupInfo;
  modifier: HrupInfo;
  contextSourceList: ContextSourceItem[];
  staticPlaceholderMap: Record<string, any>;
  statiCcontextVariablesMap: Record<string, any>;
  createTime: string;
  updateTime: string;
  language: string;
  withNextNodeScriptResultLogic: string;
  nodeType: string;
  nodeOrder: number;
  completeScriptStr: string;
}

interface SerialNumberTemplate {
  id: number;
  serialNumberRuleName: string;
  serialNumberRuleTag: string;
}

interface BaselockInfo {
  lockedType: string;
  lockedConnectLogic: string;
  operationKey: string;
  operationValue: boolean;
  mixScriptChainDTO: {
    id: number;
    mixScriptChainName: string;
    resultType: string;
  };
  cronExpression: string;
  hrupObjectBriefInfos: HrupInfo[];
}

interface CoInstanceDataLockedConfig {
  additionalProperties1: {
    lockName: string;
    lockKey: string;
    lockDescription: string;
    baselockInfos: BaselockInfo[];
  };
}

interface CustomTable {
  tenantId: number;
  id: number;
  creator: HrupInfo;
  modifier: HrupInfo;
  createTime: string;
  updateTime: string;
  tableName: string;
  tableType: string;
  tableComment: string;
  status: string;
  primaryKey: string;
  coFieldList: string;
  ctIndexList: string;
  validPrimaryKey: boolean;
}

interface BusinessObject {
  tenantId: number;
  id: number;
  creator: HrupInfo;
  modifier: HrupInfo;
  createTime: string;
  updateTime: string;
  icon: string;
  objectName: string;
  objectType: string;
  objectComment: string;
  subjectTemplate: SubjectTemplate;
  serialNumberTemplate: SerialNumberTemplate;
  status: string;
  coInstanceDataLockedConfig: CoInstanceDataLockedConfig;
  customTableId: number;
  tableName: string;
  relatedTableList: any[];
  customTable: CustomTable;
  coFormViewList: string;
  coListViewList: string;
  coDetailViewList: string;
  coPrintTemplateList: any[];
  coApplicationId: string;
}

const { Option } = Select;
const { Item: FormItem } = Form;

// 字段列表列定义
const fieldColumns = [
  {
    title: "字段名",
    dataIndex: "fieldName",
    key: "fieldName",
    render: (text: string) => <Input value={text} placeholder="请输入字段名" />,
  },
  {
    title: "字段类型",
    dataIndex: "fieldType",
    key: "fieldType",
    render: (text: string) => (
      <Select value={text} placeholder="请选择字段类型">
        <Option value="VARCHAR">VARCHAR</Option>
        <Option value="INT">INT</Option>
        <Option value="BIGINT">BIGINT</Option>
        <Option value="DATE">DATE</Option>
        <Option value="TEXT">TEXT</Option>
      </Select>
    ),
  },
  {
    title: "操作",
    key: "action",
    render: () => (
      <Button type="text" danger>
        删除
      </Button>
    ),
  },
];

// 索引列表列定义
const indexColumns = [
  {
    title: "索引名",
    dataIndex: "indexName",
    key: "indexName",
    render: (text: string) => <Input value={text} placeholder="请输入索引名" />,
  },
  {
    title: "索引类型",
    dataIndex: "indexType",
    key: "indexType",
    render: (text: string) => (
      <Select value={text} placeholder="请选择索引类型">
        <Option value="BTREE">BTREE</Option>
        <Option value="HASH">HASH</Option>
      </Select>
    ),
  },
  {
    title: "操作",
    key: "action",
    render: () => (
      <Button type="text" danger>
        删除
      </Button>
    ),
  },
];

const BusinessObjectConfig: React.FC = () => {
  const {
    selectedObject,
    FormViewList,
    setFormViewList,
    ListViewList,
    setListViewList,
    DetailViewList,
    setDetailViewList,
  } = useModel("object");
  const { search } = useLocation();
  const appId = new URLSearchParams(search).get("appId");
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [fieldData, setFieldData] = useState<any[]>([]);
  const [indexData, setIndexData] = useState<any[]>([]);

  // 保存表单数据
  const handleSave = async () => {
    try {
      setLoading(true);
      const values = await form.validateFields();
      const res: any = await objectApi.updateObjectToApplication({
        ...values,
        id: selectedObject?.id,
        coApplicationId: appId,
      });
      if (res.code === "200") {
        message.success("保存成功");
      }
    } catch (error) {
      message.error("保存失败，请检查表单填写");
    } finally {
      setLoading(false);
    }
  };
  // 获取表单视图
  const getFormViewList = async () => {
    try {
      setLoading(true);
      const res: any = await objectApi.getFormViewList({
        page: 1,
        size: 10,
        filterConditionList: [
          {
            field: "custom_object_id",
            condition: "=",
            logicalConnectionWord: "AND",
            value: `'${selectedObject?.id}'`,
          },
        ],
      });
      if (res.code === "200") {
        setFormViewList(res?.data?.list || []);
      }
    } catch (error) {
      message.error("获取表单视图失败，请检查");
    } finally {
      setLoading(false);
    }
  };
  // 添加字段
  const addField = () => {
    setFieldData([...fieldData, { fieldName: "", fieldType: "VARCHAR" }]);
    form.setFieldsValue({
      customTable: {
        ...form.getFieldValue("customTable"),
        coFieldList: [...fieldData, { fieldName: "", fieldType: "VARCHAR" }],
      },
    });
  };
  // 获取列表视图
  const getListViewList = async () => {
    try {
      setLoading(true);
      const res: any = await objectApi.getListViewList({
        page: 1,
        size: 10,
        filterConditionList: [
          {
            field: "custom_object_id",
            condition: "=",
            logicalConnectionWord: "AND",
            value: `'${selectedObject?.id}'`,
          },
        ],
      });
      if (res.code === "200") {
        setListViewList(res?.data?.list || []);
      }
    } catch (error) {
      message.error("获取列表视图失败，请检查");
    } finally {
      setLoading(false);
    }
  };
  // 获取详情视图
  const getDetailViewList = async () => {
    try {
      setLoading(true);
      const res: any = await objectApi.getDetailViewList({
        page: 1,
        size: 10,
        filterConditionList: [
          {
            field: "custom_object_id",
            condition: "=",
            logicalConnectionWord: "AND",
            value: `'${selectedObject?.id}'`,
          },
        ],
      });
      if (res.code === "200") {
        setDetailViewList(res?.data?.list || []);
      }
    } catch (error) {
      message.error("获取详情视图失败，请检查");
    } finally {
      setLoading(false);
    }
  };
  // 添加索引
  const addIndex = () => {
    setIndexData([...indexData, { indexName: "", indexType: "BTREE" }]);
    form.setFieldsValue({
      customTable: {
        ...form.getFieldValue("customTable"),
        ctIndexList: [...indexData, { indexName: "", indexType: "BTREE" }],
      },
    });
  };
  useEffect(() => {
    getFormViewList();
    getListViewList();
    getDetailViewList();
  }, [selectedObject?.id]);
  return (
    <div>
      <Form
        form={form}
        layout="vertical"
        size="middle"
        initialValues={{
          objectName: selectedObject?.objectName || "",
          objectType: selectedObject?.objectType || "",
          objectComment: selectedObject?.objectComment || "",
          tableName: selectedObject?.tableName || "",
          status: selectedObject?.status || "",
        }}
      >
        <ProCard
          style={{ overflowY: "auto" }}
          tabs={{
            items: [
              {
                label: "基础信息",
                key: "1",
                children: (
                  <Row
                    gutter={[16, 16]}
                    className="h-[calc(100vh-270px)] overflow-auto"
                  >
                    <Col span={12}>
                      <FormItem
                        label="对象名称"
                        rules={[{ required: true, message: "请输入对象名称" }]}
                        name="objectName"
                      >
                        <Input placeholder="请输入对象名称" maxLength={100} />
                      </FormItem>
                    </Col>
                    <Col span={12}>
                      <FormItem
                        name="objectType"
                        label="对象类型"
                        rules={[{ required: true, message: "请选择对象类型" }]}
                      >
                        <Select placeholder="请选择对象类型">
                          <Option value="BUSINESS">业务对象</Option>
                          <Option value="SYSTEM">系统对象</Option>
                          <Option value="RELATION">关联对象</Option>
                        </Select>
                      </FormItem>
                    </Col>
                    <Col span={24}>
                      <FormItem name="objectComment" label="对象描述">
                        <Input.TextArea
                          placeholder="请输入对象描述"
                          rows={4}
                          maxLength={500}
                        />
                      </FormItem>
                    </Col>
                    <Col span={12}>
                      <FormItem
                        name="tableName"
                        label="业务表名"
                        rules={[{ required: true, message: "请输入业务表名" }]}
                      >
                        <Input
                          disabled
                          placeholder="请输入业务表名"
                          maxLength={64}
                        />
                      </FormItem>
                    </Col>
                    <Col span={12}>
                      <FormItem
                        name="status"
                        label="状态"
                        rules={[{ required: true, message: "请选择状态" }]}
                      >
                        <Select placeholder="请选择状态">
                          <Option value="ENABLED">启用</Option>
                          <Option value="DISABLED">禁用</Option>
                        </Select>
                      </FormItem>
                    </Col>
                    <Col span={12}>
                      <FormItem name="icon" label="图标">
                        <Input placeholder="请输入图标标识" maxLength={64} />
                      </FormItem>
                    </Col>
                  </Row>
                ),
              },
              {
                label: "字段配置",
                key: "2",
                children: (
                  <>
                    <div className="flex justify-end mb-2">
                      <ModalForm
                        title="新增字段"
                        modalProps={{
                          destroyOnHidden: true,
                        }}
                        onFinish={async (values: any) => {
                          const res: any = await fieldApi.addField({
                            ...values,
                            relateTable: selectedObject?.tableName,
                            relateCtId: selectedObject?.customTableId,
                          });
                          if (res.code === "200") {
                            message.success("新增字段成功");
                            getFormViewList();
                            getListViewList();
                            getDetailViewList();
                          }
                          return res.code === "200";
                        }}
                        trigger={<Button type="primary">新增字段</Button>}
                      >
                        <ProForm.Group>
                          <ProFormText
                            width="md"
                            name="fieldShowName"
                            label="字段显示名称"
                            placeholder="请输入字段显示名称"
                            rules={[
                              {
                                required: true,
                                message: "请输入字段显示名称",
                              },
                            ]}
                          />

                          <ProFormText
                            width="md"
                            name="fieldName"
                            label="字段名"
                            placeholder="请输入字段名"
                            rules={[
                              { required: true, message: "请输入字段名" },
                            ]}
                          />
                        </ProForm.Group>
                        <ProForm.Group>
                          <ProFormSelect
                            width="md"
                            name="fieldType"
                            label="字段类型"
                            placeholder="请选择字段类型"
                            options={[
                              { label: "文本", value: "VARCHAR" },
                              { label: "长文本", value: "TEXT" },
                              { label: "JSONB", value: "JSONB" },
                              {
                                label: "整数类型",
                                value: "INT",
                              },
                              {
                                label: "长整数类型",
                                value: "BIGINT",
                              },
                              {
                                label: "小数类型",
                                value: "NUMERIC",
                              },
                              {
                                label: "Boolean类型",
                                value: "BOOLEAN",
                              },
                              {
                                label: "日期类型",
                                value: "DATE",
                              },
                              {
                                label: "金额类型",
                                value: "DECIMAL",
                              },
                            ]}
                            rules={[
                              { required: true, message: "请选择字段类型" },
                            ]}
                          />
                          <ProFormDependency name={["fieldType"]}>
                            {({ fieldType }) =>
                              (fieldType === "VARCHAR" ||
                                fieldType === "TEXT") && (
                                <ProFormDigit
                                  label="字段长度"
                                  name="length"
                                  width="md"
                                  min={1}
                                  max={65535}
                                  fieldProps={{
                                    precision: 0,
                                  }}
                                />
                              )
                            }
                          </ProFormDependency>
                        </ProForm.Group>
                        <ProFormTextArea label="字段描述" name="comment" />
                        <ProFormText label="字段默认值" name="defaultValue" />

                        <ProFormDependency name={["fieldType"]}>
                          {({ fieldType }) => (
                            <ProForm.Group>
                              <ProFormDigit
                                label="精度"
                                name="precision"
                                rules={[
                                  {
                                    required: fieldType === "DECIMAL",
                                    message: "请输入精度",
                                  },
                                ]}
                                width="md"
                              />
                              <ProFormDigit
                                label="小数位数"
                                name="scale"
                                rules={[
                                  {
                                    required:
                                      fieldType === "DECIMAL" ||
                                      fieldType === "NUMERIC",
                                    message: "请输入小数位数",
                                  },
                                ]}
                                width="md"
                              />
                            </ProForm.Group>
                          )}
                        </ProFormDependency>

                        <ProForm.Group>
                          <ProFormSwitch
                            label="是否唯一"
                            name="isUnique"
                            width="md"
                          />
                          <ProFormSwitch
                            label="是否启用"
                            name="status"
                            width="md"
                          />
                          <ProFormSwitch
                            label="是否自动递增"
                            name="autoIncrement"
                            width="md"
                          />
                        </ProForm.Group>
                      </ModalForm>
                    </div>
                    <div className="grid grid-cols-5 gap-4">
                      {selectedObject?.customTable?.ctFieldList
                        ?.filter(
                          (item: any) => !defaultField.includes(item.fieldName)
                        )
                        ?.map((field: any) => (
                          <ModalForm
                            title="编辑字段"
                            modalProps={{
                              destroyOnHidden: true,
                            }}
                            onFinish={async (values: any) => {}}
                            trigger={
                              <Card title={field?.fieldShowName} hoverable>
                                {field?.comment}
                              </Card>
                            }
                            initialValues={field}
                          >
                            <ProForm.Group>
                              <ProFormText
                                width="md"
                                name="fieldShowName"
                                label="字段显示名称"
                                placeholder="请输入字段显示名称"
                                rules={[
                                  {
                                    required: true,
                                    message: "请输入字段显示名称",
                                  },
                                ]}
                              />

                              <ProFormText
                                width="md"
                                name="fieldName"
                                label="字段名"
                                placeholder="请输入字段名"
                                rules={[
                                  { required: true, message: "请输入字段名" },
                                ]}
                              />
                            </ProForm.Group>
                            <ProForm.Group>
                              <ProFormSelect
                                width="md"
                                name="fieldType"
                                label="字段类型"
                                placeholder="请选择字段类型"
                                options={[
                                  { label: "文本", value: "VARCHAR" },
                                  { label: "长文本", value: "TEXT" },
                                  { label: "JSONB", value: "JSONB" },
                                  {
                                    label: "整数类型",
                                    value: "INT",
                                  },
                                  {
                                    label: "长整数类型",
                                    value: "BIGINT",
                                  },
                                  {
                                    label: "小数类型",
                                    value: "NUMERIC",
                                  },
                                  {
                                    label: "Boolean类型",
                                    value: "BOOLEAN",
                                  },
                                  {
                                    label: "日期类型",
                                    value: "DATE",
                                  },
                                  {
                                    label: "金额类型",
                                    value: "DECIMAL",
                                  },
                                ]}
                                rules={[
                                  { required: true, message: "请选择字段类型" },
                                ]}
                              />
                              <ProFormDependency name={["fieldType"]}>
                                {({ fieldType }) =>
                                  (fieldType === "VARCHAR" ||
                                    fieldType === "TEXT") && (
                                    <ProFormDigit
                                      label="字段长度"
                                      name="length"
                                      width="md"
                                      min={1}
                                      max={65535}
                                      fieldProps={{
                                        precision: 0,
                                      }}
                                    />
                                  )
                                }
                              </ProFormDependency>
                            </ProForm.Group>
                            <ProFormTextArea label="字段描述" name="comment" />
                            <ProFormText
                              label="字段默认值"
                              name="defaultValue"
                            />
                            <ProFormDependency name={["fieldType"]}>
                              {({ fieldType }) =>
                                (fieldType === "NUMERIC" ||
                                  fieldType === "DECIMAL") && (
                                  <ProForm.Group>
                                    <ProFormDigit
                                      label="精度"
                                      name="precision"
                                      rules={[
                                        {
                                          required: fieldType === "DECIMAL",
                                          message: "请输入精度",
                                        },
                                      ]}
                                      width="md"
                                    />
                                    <ProFormDigit
                                      label="小数位数"
                                      name="scale"
                                      width="md"
                                      rules={[
                                        {
                                          required:
                                            fieldType === "NUMERIC" ||
                                            fieldType === "DECIMAL",
                                          message: "请输入精度",
                                        },
                                      ]}
                                    />
                                  </ProForm.Group>
                                )
                              }
                            </ProFormDependency>

                            <ProForm.Group>
                              <ProFormSwitch
                                label="是否唯一"
                                name="isUnique"
                                width="md"
                              />
                              <ProFormSwitch
                                label="是否启用"
                                name="status"
                                width="md"
                              />
                              <ProFormSwitch
                                label="是否自动递增"
                                name="autoIncrement"
                                width="md"
                              />
                            </ProForm.Group>
                          </ModalForm>
                        ))}
                    </div>
                  </>
                ),
              },

              {
                label: "视图配置",
                key: "3",
                children: (
                  <Row
                    gutter={[16, 16]}
                    className="h-[calc(100vh-270px)] overflow-auto"
                  >
                    <Col span={24}>
                      <Card
                        title="表单视图配置"
                        size="small"
                        extra={
                          <ModalForm
                            title="添加表单视图"
                            modalProps={{
                              destroyOnHidden: true,
                              closable: false,
                            }}
                            trigger={
                              <Button type="primary" size="small">
                                <PlusSquareOutlined />
                                表单视图
                              </Button>
                            }
                            onFinish={async (values) => {
                              const newForm = {
                                coFormView: {
                                  createTime: "",
                                  updateTime: "",
                                  status: "ENABLED",
                                  customObjectId: "",
                                  pcViewComponentList: [],
                                  mobileViewComponentList: [],
                                  pcViewComponentMappingFieldInfoList: [],
                                  mobileViewComponentMappingFieldInfoList: [],
                                  extendConfig: {},
                                  currentViewVersion: "1.0.0",
                                  coFormViewVersionList: [],
                                  ...values,
                                },
                                formViewRelatedCoId: selectedObject?.id,
                              };
                              const res: any =
                                await objectApi.addObjectViewToApplication(
                                  newForm
                                );
                              if (res.code === "200") {
                                message.success("添加视图成功");
                                getFormViewList();
                                return true;
                              } else {
                                message.error("添加视图失败，请检查");
                                return false;
                              }
                            }}
                          >
                            <ProForm.Group>
                              <ProFormText
                                width="md"
                                name="coFormViewName"
                                label="表单视图名称"
                                rules={[
                                  {
                                    required: true,
                                    message: "请输入表单视图名称",
                                  },
                                ]}
                              />
                            </ProForm.Group>
                            <ProFormTextArea
                              name="description"
                              label="表单视图描述"
                            />
                          </ModalForm>
                        }
                      >
                        {FormViewList.length ? (
                          <>
                            {FormViewList.map((item: any) => (
                              <div className="flex items-center justify-between p-1 transition-all hover:bg-[#f5f5f5] cursor-pointer">
                                {/* 表单视图名称 */}
                                <div>
                                  <p className="text-[14px] font-bold">
                                    {item.coFormViewName}
                                  </p>
                                  <p className="text-[12px] text-[#666]">
                                    {item.description}
                                  </p>
                                  <p className="text-[12px] text-[#666]">
                                    版本：{item.currentViewVersion}
                                  </p>
                                  <p className="text-[12px] text-[#666]">
                                    创建时间：{item.createTime}
                                  </p>
                                  <p className="text-[12px] text-[#666]">
                                    更新时间：{item.updateTime}
                                  </p>
                                </div>
                                {/* 操作 */}
                                <div>
                                  <Button
                                    type="text"
                                    color="blue"
                                    onClick={() => {
                                      window.open(
                                        `/sys/formdesign?formViewId=${item.id}&objectId=${selectedObject?.id}&appId=${appId}`
                                      );
                                    }}
                                  >
                                    设计
                                  </Button>
                                  <ModalForm
                                    title="编辑表单视图"
                                    modalProps={{
                                      destroyOnHidden: true,
                                      closable: false,
                                    }}
                                    trigger={<Button type="text">编辑</Button>}
                                    onFinish={async (values) => {
                                      const newForm = {
                                        coFormView: {
                                          ...item,
                                          ...values,
                                        },
                                        formViewRelatedCoId: selectedObject?.id,
                                      };
                                      const res: any =
                                        await objectApi.addObjectViewToApplication(
                                          newForm
                                        );
                                      if (res.code === "200") {
                                        message.success("编辑视图成功");
                                        getFormViewList();
                                        return true;
                                      } else {
                                        message.error("编辑视图失败，请检查");
                                        return false;
                                      }
                                    }}
                                  >
                                    <ProForm.Group>
                                      <ProFormText
                                        initialValue={item.coFormViewName}
                                        width="md"
                                        name="coFormViewName"
                                        label="表单视图名称"
                                        rules={[
                                          {
                                            required: true,
                                            message: "请输入表单视图名称",
                                          },
                                        ]}
                                      />
                                    </ProForm.Group>
                                    <ProFormTextArea
                                      name="description"
                                      label="表单视图描述"
                                      initialValue={item.description}
                                    />
                                  </ModalForm>

                                  <Button
                                    type="text"
                                    danger
                                    onClick={() =>
                                      Modal.confirm({
                                        title: "确认删除吗？",
                                        okText: "确认",
                                        okType: "danger",
                                        onOk: async () => {
                                          const res: any =
                                            await objectApi.deleteFormViewToApplication(
                                              {
                                                id: item.id,
                                              }
                                            );
                                          if (res.code === "200") {
                                            message.success("删除视图成功");
                                            getFormViewList();
                                          }
                                        },
                                      })
                                    }
                                  >
                                    删除
                                  </Button>
                                </div>
                              </div>
                            ))}
                            <div></div>
                          </>
                        ) : (
                          <CustomEmpty
                            description={"暂无表单"}
                            image="contentEmpty"
                            size={200}
                          />
                        )}
                      </Card>
                    </Col>
                    <Col span={24}>
                      <Card
                        title="列表视图配置"
                        size="small"
                        extra={
                          <ModalForm
                            title="添加列表视图"
                            modalProps={{
                              destroyOnHidden: true,
                              closable: false,
                            }}
                            trigger={
                              <Button type="primary" size="small">
                                <PlusSquareOutlined />
                                列表视图
                              </Button>
                            }
                            onFinish={async (values) => {
                              const newListView = {
                                coListView: {
                                  createTime: "",
                                  updateTime: "",
                                  coListViewName: "",
                                  status: "ENABLED",
                                  description: "",
                                  customObjectId: "",
                                  pcViewComponentList: [],
                                  mobileViewComponentList: [],
                                  extendConfig: {},
                                  currentViewVersion: "1.0.0",
                                  coListViewVersionList: [],
                                  coListViewLogList: [],
                                  ...values,
                                },
                                listViewRelatedCoId: selectedObject?.id,
                              };
                              const res: any =
                                await objectApi.addListViewToApplication(
                                  newListView
                                );
                              if (res.code === "200") {
                                message.success("添加视图成功");
                                getListViewList();
                                return true;
                              } else {
                                message.error("添加视图失败，请检查");
                                return false;
                              }
                            }}
                          >
                            <ProForm.Group>
                              <ProFormText
                                width="md"
                                name="coListViewName"
                                label="列表视图名称"
                                rules={[
                                  {
                                    required: true,
                                    message: "请输入列表视图名称",
                                  },
                                ]}
                              />
                            </ProForm.Group>
                            <ProFormTextArea
                              name="description"
                              label="列表视图描述"
                            />
                          </ModalForm>
                        }
                      >
                        {ListViewList.length ? (
                          <>
                            {ListViewList.map((item: any) => (
                              <div className="flex items-center justify-between p-1 transition-all hover:bg-[#f5f5f5] cursor-pointer">
                                {/* 表单视图名称 */}
                                <div>
                                  <p className="text-[14px] font-bold">
                                    {item?.coListViewName}
                                  </p>
                                  <p className="text-[12px] text-[#666]">
                                    {item?.description}
                                  </p>
                                  <p className="text-[12px] text-[#666]">
                                    版本：{item?.currentViewVersion}
                                  </p>
                                  <p className="text-[12px] text-[#666]">
                                    创建时间：{item?.createTime}
                                  </p>
                                  <p className="text-[12px] text-[#666]">
                                    更新时间：{item?.updateTime}
                                  </p>
                                </div>
                                {/* 操作 */}
                                <div>
                                  <Button
                                    type="text"
                                    color="blue"
                                    onClick={() => {
                                      window.open(
                                        `/sys/listdesign?listViewId=${item.id}&objectId=${selectedObject?.id}&appId=${appId}`
                                      );
                                    }}
                                  >
                                    设计
                                  </Button>
                                  <ModalForm
                                    title="编辑列表视图"
                                    modalProps={{
                                      destroyOnHidden: true,
                                      closable: false,
                                    }}
                                    trigger={<Button type="text">编辑</Button>}
                                    onFinish={async (values) => {
                                      const newForm = {
                                        coListView: {
                                          ...item,
                                          ...values,
                                        },
                                        listViewRelatedCoId: selectedObject?.id,
                                      };
                                      const res: any =
                                        await objectApi.addListViewToApplication(
                                          newForm
                                        );
                                      if (res.code === "200") {
                                        message.success("编辑视图成功");
                                        getListViewList();
                                        return true;
                                      } else {
                                        message.error("编辑视图失败，请检查");
                                        return false;
                                      }
                                    }}
                                  >
                                    <ProForm.Group>
                                      <ProFormText
                                        initialValue={item?.coListViewName}
                                        width="md"
                                        name="coListViewName"
                                        label="列表视图名称"
                                        rules={[
                                          {
                                            required: true,
                                            message: "请输入列表视图名称",
                                          },
                                        ]}
                                      />
                                    </ProForm.Group>
                                    <ProFormTextArea
                                      name="description"
                                      label="列表视图描述"
                                      initialValue={item?.description}
                                    />
                                  </ModalForm>

                                  <Button
                                    type="text"
                                    danger
                                    onClick={() =>
                                      Modal.confirm({
                                        title: "确认删除吗？",
                                        okText: "确认",
                                        okType: "danger",
                                        onOk: async () => {
                                          const res: any =
                                            await objectApi.deleteListViewToApplication(
                                              {
                                                id: item.id,
                                              }
                                            );
                                          if (res.code === "200") {
                                            message.success("删除视图成功");
                                            getFormViewList();
                                          }
                                        },
                                      })
                                    }
                                  >
                                    删除
                                  </Button>
                                </div>
                              </div>
                            ))}
                          </>
                        ) : (
                          <CustomEmpty
                            description={"暂无列表视图"}
                            image="contentEmpty"
                            size={200}
                          />
                        )}
                      </Card>
                    </Col>
                    <Col span={24}>
                      <Card
                        title="详情视图配置"
                        size="small"
                        extra={
                          <ModalForm
                            title="添加详情视图"
                            modalProps={{
                              destroyOnHidden: true,
                              closable: false,
                            }}
                            trigger={
                              <Button type="primary" size="small">
                                <PlusSquareOutlined />
                                详情视图
                              </Button>
                            }
                            onFinish={async (values) => {
                              const newForm = {
                                coDetailView: {
                                  createTime: "",
                                  updateTime: "",
                                  coDetailViewName: "",
                                  status: "DRAFT",
                                  description: "",
                                  customObjectId: "",
                                  pcViewComponentList: [],
                                  mobileViewComponentList: [],
                                  pcViewComponentMappingFieldInfoList: [],
                                  mobileViewComponentMappingFieldInfoList: [],
                                  extendConfig: {},
                                  currentViewVersion: "1.0.0",
                                  coFormViewVersionList: [],
                                  coFormViewLogList: [],
                                  ...values,
                                },
                                detailViewRelatedCoId: selectedObject?.id,
                              };
                              const res: any =
                                await objectApi.addDetailViewToApplication(
                                  newForm
                                );
                              if (res.code === "200") {
                                message.success("添加详情视图成功");
                                getFormViewList();
                                return true;
                              } else {
                                message.error("添加视图失败，请检查");
                                return false;
                              }
                            }}
                          >
                            <ProForm.Group>
                              <ProFormText
                                width="md"
                                name="coDetailViewName"
                                label="详情视图名称"
                                rules={[
                                  {
                                    required: true,
                                    message: "请输入详情视图名称",
                                  },
                                ]}
                              />
                            </ProForm.Group>
                            <ProFormTextArea
                              name="description"
                              label="详情视图描述"
                            />
                          </ModalForm>
                        }
                      >
                        {DetailViewList.length > 0 ? (
                          DetailViewList.map((item: any, index: number) => (
                            <div className="flex items-center justify-between p-1 transition-all hover:bg-[#f5f5f5] cursor-pointer">
                              {/* 详情视图名称 */}
                              <div>
                                <p className="text-[14px] font-bold">
                                  {item?.coDetailViewName}
                                </p>
                                <p className="text-[12px] text-[#666]">
                                  {item?.description}
                                </p>
                                <p className="text-[12px] text-[#666]">
                                  版本：{item?.currentViewVersion}
                                </p>
                                <p className="text-[12px] text-[#666]">
                                  创建时间：{item?.createTime}
                                </p>
                                <p className="text-[12px] text-[#666]">
                                  更新时间：{item?.updateTime}
                                </p>
                              </div>
                              {/* 操作 */}
                              <div>
                                <Button
                                  type="text"
                                  color="blue"
                                  onClick={() => {
                                    window.open(
                                      `/sys/detailDesign?detailViewId=${item.id}&objectId=${selectedObject?.id}&appId=${appId}`
                                    );
                                  }}
                                >
                                  设计
                                </Button>
                                <ModalForm
                                  title="编辑详情视图"
                                  modalProps={{
                                    destroyOnHidden: true,
                                    closable: false,
                                  }}
                                  trigger={<Button type="text">编辑</Button>}
                                  onFinish={async (values) => {
                                    const newForm = {
                                      coDetailView: {
                                        ...item,
                                        ...values,
                                      },
                                      detailViewRelatedCoId: selectedObject?.id,
                                    };
                                    const res: any =
                                      await objectApi.addDetailViewToApplication(
                                        newForm
                                      );
                                    if (res.code === "200") {
                                      message.success("编辑视图成功");
                                      getDetailViewList();
                                      return true;
                                    } else {
                                      message.error("编辑视图失败，请检查");
                                      return false;
                                    }
                                  }}
                                >
                                  <ProForm.Group>
                                    <ProFormText
                                      initialValue={item?.coDetailViewName}
                                      width="md"
                                      name="coDetailViewName"
                                      label="详情视图名称"
                                      rules={[
                                        {
                                          required: true,
                                          message: "请输入详情视图名称",
                                        },
                                      ]}
                                    />
                                  </ProForm.Group>
                                  <ProFormTextArea
                                    name="description"
                                    label="详情视图描述"
                                    initialValue={item?.description}
                                  />
                                </ModalForm>

                                <Button
                                  type="text"
                                  danger
                                  onClick={() =>
                                    Modal.confirm({
                                      title: "确认删除吗？",
                                      okText: "确认",
                                      okType: "danger",
                                      onOk: async () => {
                                        const res: any =
                                          await objectApi.deleteDetailViewToApplication(
                                            {
                                              id: item.id,
                                            }
                                          );
                                        if (res.code === "200") {
                                          message.success("删除视图成功");
                                          getFormViewList();
                                        }
                                      },
                                    })
                                  }
                                >
                                  删除
                                </Button>
                              </div>
                            </div>
                          ))
                        ) : (
                          <CustomEmpty
                            description={"暂无详情视图"}
                            image="contentEmpty"
                            size={200}
                          />
                        )}
                      </Card>
                    </Col>
                  </Row>
                ),
              },
              {
                label: "高级配置",
                key: "4",
                children: (
                  <div className="h-[calc(100vh-270px)] overflow-x-hidden overflow-y-auto">
                    <Row gutter={[16, 16]}>
                      <Col span={12}>
                        <FormItem
                          name={[
                            "serialNumberTemplate",
                            "serialNumberRuleName",
                          ]}
                          label="序列号规则名称"
                        >
                          <Input
                            placeholder="请输入序列号规则名称"
                            maxLength={64}
                          />
                        </FormItem>
                      </Col>
                      <Col span={12}>
                        <FormItem
                          name={["serialNumberTemplate", "serialNumberRuleTag"]}
                          label="序列号规则标签"
                        >
                          <Input
                            placeholder="请输入序列号规则标签"
                            maxLength={64}
                          />
                        </FormItem>
                      </Col>
                    </Row>
                    <FormItem
                      name={[
                        "coInstanceDataLockedConfig",
                        "additionalProperties1",
                        "lockName",
                      ]}
                      label="锁名称"
                    >
                      <Input placeholder="请输入锁名称" maxLength={64} />
                    </FormItem>
                    <FormItem
                      name={[
                        "coInstanceDataLockedConfig",
                        "additionalProperties1",
                        "lockKey",
                      ]}
                      label="锁标识"
                    >
                      <Input placeholder="请输入锁标识" maxLength={64} />
                    </FormItem>
                    <FormItem
                      name={[
                        "coInstanceDataLockedConfig",
                        "additionalProperties1",
                        "lockDescription",
                      ]}
                      label="锁描述"
                    >
                      <Input.TextArea placeholder="请输入锁描述" rows={3} />
                    </FormItem>
                  </div>
                ),
              },
              {
                label: "索引配置",
                key: "5",
                children: (
                  <div className="h-[calc(100vh-270px)] overflow-x-hidden overflow-y-auto">
                    <Row gutter={[16, 16]}>
                      <Col span={12}>
                        <FormItem
                          name={[
                            "serialNumberTemplate",
                            "serialNumberRuleName",
                          ]}
                          label="序列号规则名称"
                        >
                          <Input
                            placeholder="请输入序列号规则名称"
                            maxLength={64}
                          />
                        </FormItem>
                      </Col>
                      <Col span={12}>
                        <FormItem
                          name={["serialNumberTemplate", "serialNumberRuleTag"]}
                          label="序列号规则标签"
                        >
                          <Input
                            placeholder="请输入序列号规则标签"
                            maxLength={64}
                          />
                        </FormItem>
                      </Col>
                    </Row>
                    <FormItem
                      name={[
                        "coInstanceDataLockedConfig",
                        "additionalProperties1",
                        "lockName",
                      ]}
                      label="锁名称"
                    >
                      <Input placeholder="请输入锁名称" maxLength={64} />
                    </FormItem>
                    <FormItem
                      name={[
                        "coInstanceDataLockedConfig",
                        "additionalProperties1",
                        "lockKey",
                      ]}
                      label="锁标识"
                    >
                      <Input placeholder="请输入锁标识" maxLength={64} />
                    </FormItem>
                    <FormItem
                      name={[
                        "coInstanceDataLockedConfig",
                        "additionalProperties1",
                        "lockDescription",
                      ]}
                      label="锁描述"
                    >
                      <Input.TextArea placeholder="请输入锁描述" rows={3} />
                    </FormItem>
                  </div>
                ),
              },
            ],
          }}
          actions={[
            <div className="flex justify-end px-2 gap-2">
              <Button
                type="primary"
                icon={<SaveOutlined />}
                onClick={handleSave}
                loading={loading}
              >
                保存配置
              </Button>
            </div>,
          ]}
        />
      </Form>
    </div>
  );
};

export default BusinessObjectConfig;
