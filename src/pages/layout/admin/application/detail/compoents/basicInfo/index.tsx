import formApi from "@/api/methods/form";
import CustomEmpty from "@/components/Empty";
import {
  PlusSquareOutlined,
  ReloadOutlined,
  SaveOutlined,
} from "@ant-design/icons";
import {
  ModalForm,
  ProCard,
  ProForm,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-components";
import {
  Button,
  Card,
  Col,
  Divider,
  Form,
  Input,
  InputNumber,
  message,
  Row,
  Select,
  Switch,
  Table,
  Tabs,
  Typography,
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
}

// 初始数据
const initialData: BusinessObject = {
  tenantId: 1725088696966672384,
  id: 1,
  creator: {
    hrupId: "10001$user#",
    hrupName: "张三",
    hrupImg: "https://avatars.githubusercontent.com/u/10001?v=4",
    hrupType: "user",
  },
  modifier: {
    hrupId: "10001$user#",
    hrupName: "张三",
    hrupImg: "https://avatars.githubusercontent.com/u/10001?v=4",
    hrupType: "user",
  },
  createTime: "",
  updateTime: "",
  icon: "",
  objectName: "客户信息对象",
  objectType: "BUSINESS",
  objectComment: "存储客户基础信息的业务对象",
  subjectTemplate: {
    codeName: "",
    codeId: "",
    executionType: "",
    executeMethodName: "",
    scriptStr: "",
    scriptPrefixStr: "",
    scriptSuffixStr: "",
    codeDescription: "",
    creator: {
      hrupId: "10001$user#",
      hrupName: "张三",
      hrupImg: "https://avatars.githubusercontent.com/u/10001?v=4",
      hrupType: "user",
    },
    modifier: {
      hrupId: "10001$user#",
      hrupName: "张三",
      hrupImg: "https://avatars.githubusercontent.com/u/10001?v=4",
      hrupType: "user",
    },
    contextSourceList: [
      {
        tenantId: 0,
        sourceName: "",
        sourceClass: "",
        sourceInstanceTable: "",
        sourceId: "",
        sourcePath: "",
        sourceObject: {},
        templateToInstance: true,
        templateDefinitionInstanceFormula: true,
      },
    ],
    staticPlaceholderMap: {},
    statiCcontextVariablesMap: {},
    createTime: "",
    updateTime: "",
    language: "",
    withNextNodeScriptResultLogic: "",
    nodeType: "",
    nodeOrder: 0,
    completeScriptStr: "",
  },
  serialNumberTemplate: {
    id: 0,
    serialNumberRuleName: "",
    serialNumberRuleTag: "",
  },
  status: "ENABLED",
  coInstanceDataLockedConfig: {
    additionalProperties1: {
      lockName: "",
      lockKey: "",
      lockDescription: "",
      baselockInfos: [
        {
          lockedType: "",
          lockedConnectLogic: "",
          operationKey: "",
          operationValue: true,
          mixScriptChainDTO: {
            id: 0,
            mixScriptChainName: "",
            resultType: "",
          },
          cronExpression: "",
          hrupObjectBriefInfos: [
            {
              hrupId: "10001$user#",
              hrupName: "张三",
              hrupImg: "https://avatars.githubusercontent.com/u/10001?v=4",
              hrupType: "user",
            },
          ],
        },
      ],
    },
  },
  customTableId: 0,
  tableName: "biz_customer",
  relatedTableList: [],
  customTable: {
    tenantId: 1725088696966672384,
    id: 1,
    creator: {
      hrupId: "10001$user#",
      hrupName: "张三",
      hrupImg: "https://avatars.githubusercontent.com/u/10001?v=4",
      hrupType: "user",
    },
    modifier: {
      hrupId: "10001$user#",
      hrupName: "张三",
      hrupImg: "https://avatars.githubusercontent.com/u/10001?v=4",
      hrupType: "user",
    },
    createTime: "",
    updateTime: "",
    tableName: "co_form_12345678",
    tableType: "RELATION",
    tableComment: "存储客户基础信息的业务对象",
    status: "ENABLED",
    primaryKey: "id",
    coFieldList: '[{"fieldName":"username","fieldType":"VARCHAR"}]',
    ctIndexList: '[{"indexName":"idx_username","indexType":"BTREE"}]',
    validPrimaryKey: true,
  },
  coFormViewList: '[{"formViewName":"客户表单","formViewType":"WEB"}]',
  coListViewList: '[{"listViewName":"客户列表","listViewType":"WEB"}]',
  coDetailViewList: '[{"detailViewName":"客户详情","detailViewType":"WEB"}]',
  coPrintTemplateList: [{}],
};

const { Title, Text } = Typography;
const { TabPane } = Tabs;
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
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [fieldData, setFieldData] = useState<any[]>([]);
  const [indexData, setIndexData] = useState<any[]>([]);

  // 初始化表单数据
  useEffect(() => {
    form.setFieldsValue({
      ...initialData,
      customTable: {
        ...initialData.customTable,
        // 解析JSON字符串为对象
        coFieldList: JSON.parse(initialData.customTable.coFieldList || "[]"),
        ctIndexList: JSON.parse(initialData.customTable.ctIndexList || "[]"),
      },
      coFormViewList: JSON.parse(initialData.coFormViewList || "[]"),
      coListViewList: JSON.parse(initialData.coListViewList || "[]"),
      coDetailViewList: JSON.parse(initialData.coDetailViewList || "[]"),
    });

    // 初始化字段和索引表格数据
    setFieldData(JSON.parse(initialData.customTable.coFieldList || "[]"));
    setIndexData(JSON.parse(initialData.customTable.ctIndexList || "[]"));
  }, [form]);

  // 保存表单数据
  const handleSave = async () => {
    try {
      setLoading(true);
      const values = await form.validateFields();

      // 处理JSON字段格式化
      const submitData = {
        ...values,
        customTable: {
          ...values.customTable,
          coFieldList: JSON.stringify(values.customTable.coFieldList),
          ctIndexList: JSON.stringify(values.customTable.ctIndexList),
        },
        coFormViewList: JSON.stringify(values.coFormViewList),
        coListViewList: JSON.stringify(values.coListViewList),
        coDetailViewList: JSON.stringify(values.coDetailViewList),
      };

      console.log("保存的数据：", submitData);
      // 这里可以替换为实际的API调用
      message.success("保存成功");
    } catch (error) {
      console.error("保存失败：", error);
      message.error("保存失败，请检查表单填写");
    } finally {
      setLoading(false);
    }
  };

  // 重置表单
  const handleReset = () => {
    form.resetFields();
    setFieldData(JSON.parse(initialData.customTable.coFieldList || "[]"));
    setIndexData(JSON.parse(initialData.customTable.ctIndexList || "[]"));
    message.info("表单已重置");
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

  return (
    <div>
      <Form
        form={form}
        layout="vertical"
        size="middle"
        initialValues={{ status: "ENABLED" }}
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
                        name="objectName"
                        label="对象名称"
                        rules={[{ required: true, message: "请输入对象名称" }]}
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
                      <FormItem
                        name="objectComment"
                        label="对象描述"
                        rules={[{ required: true, message: "请输入对象描述" }]}
                      >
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
                        <Input placeholder="请输入业务表名" maxLength={64} />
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
                    <Col span={12}>
                      <FormItem
                        name="tenantId"
                        label="租户ID"
                        rules={[{ required: true, message: "请输入租户ID" }]}
                      >
                        <InputNumber
                          style={{ width: "100%" }}
                          placeholder="请输入租户ID"
                          precision={0}
                        />
                      </FormItem>
                    </Col>
                  </Row>
                ),
              },
              {
                label: "表配置",
                key: "2",
                children: (
                  <>
                    <FormItem>
                      {(fields: any) => (
                        <>
                          {fields.map(({ key, name, ...restField }: any) => (
                            <Card
                              key={key}
                              size="small"
                              title="自定义表配置"
                              style={{ marginBottom: 16 }}
                            >
                              <Row gutter={[16, 16]}>
                                <Col span={12}>
                                  <FormItem
                                    {...restField}
                                    name={[name, "tableName"]}
                                    label="物理表名"
                                    rules={[
                                      {
                                        required: true,
                                        message: "请输入物理表名",
                                      },
                                    ]}
                                  >
                                    <Input
                                      placeholder="请输入物理表名"
                                      maxLength={64}
                                    />
                                  </FormItem>
                                </Col>
                                <Col span={12}>
                                  <FormItem
                                    {...restField}
                                    name={[name, "tableType"]}
                                    label="表类型"
                                    rules={[
                                      {
                                        required: true,
                                        message: "请选择表类型",
                                      },
                                    ]}
                                  >
                                    <Select placeholder="请选择表类型">
                                      <Option value="RELATION">关联表</Option>
                                      <Option value="MASTER">主表</Option>
                                      <Option value="SLAVE">从表</Option>
                                    </Select>
                                  </FormItem>
                                </Col>
                                <Col span={12}>
                                  <FormItem
                                    {...restField}
                                    name={[name, "primaryKey"]}
                                    label="主键"
                                    rules={[
                                      { required: true, message: "请输入主键" },
                                    ]}
                                  >
                                    <Input
                                      placeholder="请输入主键字段名"
                                      maxLength={64}
                                    />
                                  </FormItem>
                                </Col>
                                <Col span={12}>
                                  <FormItem
                                    {...restField}
                                    name={[name, "validPrimaryKey"]}
                                    label="主键有效"
                                    valuePropName="checked"
                                  >
                                    <Switch />
                                  </FormItem>
                                </Col>
                                <Col span={24}>
                                  <FormItem
                                    {...restField}
                                    name={[name, "tableComment"]}
                                    label="表描述"
                                  >
                                    <Input.TextArea
                                      placeholder="请输入表描述"
                                      rows={3}
                                      maxLength={500}
                                    />
                                  </FormItem>
                                </Col>
                              </Row>

                              {/* 字段列表 */}
                              <Divider orientation="left">字段配置</Divider>
                              <Table
                                columns={fieldColumns}
                                dataSource={fieldData}
                                rowKey="key"
                                pagination={false}
                                footer={() => (
                                  <Button
                                    type="dashed"
                                    onClick={addField}
                                    block
                                  >
                                    添加字段
                                  </Button>
                                )}
                              />

                              {/* 索引列表 */}
                              <Divider orientation="left">索引配置</Divider>
                              <Table
                                columns={indexColumns}
                                dataSource={indexData}
                                rowKey="key"
                                pagination={false}
                                footer={() => (
                                  <Button
                                    type="dashed"
                                    onClick={addIndex}
                                    block
                                  >
                                    添加索引
                                  </Button>
                                )}
                              />
                            </Card>
                          ))}
                        </>
                      )}
                    </FormItem>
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
                              destroyOnClose: true,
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
                                createTime: "",
                                updateTime: "",
                                coFormViewName: "",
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
                              };
                              const res = await formApi.addForm(newForm);
                              console.log(res);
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
                        <CustomEmpty
                          description={"暂无表单"}
                          image="contentEmpty"
                          size={200}
                        />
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
                              destroyOnClose: true,
                              closable: false,
                            }}
                            trigger={
                              <Button type="primary" size="small">
                                <PlusSquareOutlined />
                                列表视图
                              </Button>
                            }
                            onFinish={async (values) => {
                              const newForm = {
                                createTime: "",
                                updateTime: "",
                                coFormViewName: "",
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
                              };
                              const res = await formApi.addForm(newForm);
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
                        <CustomEmpty
                          description={"暂无列表视图"}
                          image="contentEmpty"
                          size={200}
                        />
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
                              destroyOnClose: true,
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
                                createTime: "",
                                updateTime: "",
                                coFormViewName: "",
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
                              };
                              const res = await formApi.addForm(newForm);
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
                        <CustomEmpty
                          description={"暂无详情视图"}
                          image="contentEmpty"
                          size={200}
                        />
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
            ],
          }}
          actions={[
            <div className="flex justify-end px-2 gap-2">
              <Button icon={<ReloadOutlined />} onClick={handleReset}>
                重置
              </Button>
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
