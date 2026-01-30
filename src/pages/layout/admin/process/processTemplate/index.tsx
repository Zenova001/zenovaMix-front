import objectApi from "@/api/methods/object";
import ProcessApi from "@/api/methods/process";
import CommonCodeEditor from "@/components/CodeEditor/CodeEditor/views/extend/CommonCodeEditor";
import AddressBook from "@/components/DynamicComponent/components/PC/AddressBook";
import MyIcon from "@/components/MyIcon";
import ProcessDesign from "@/components/ProcessDesign";
import {
  PageContainer,
  ProFormDependency,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
  ProTable,
  StepsForm,
} from "@ant-design/pro-components";
import { Button, Drawer, message, Modal, Space } from "antd";
import { useEffect, useRef, useState } from "react";
import "./index.less";
const ProcessTemplate = () => {
  const [nodeConfig, setNodeConfig] = useState<any>({ nodeUserList: [] });
  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [current, setCurrent] = useState<any>(0);
  const processTableRef = useRef<any>(null);
  const [processSubjectTemplate, setProcessSubjectTemplate] = useState<any>({
    codeId: "scriptTextA",
    creator: null,
    codeName: "测试节点脚本A",
    language: "java",
    modifier: null,
    nodeType: "normal",
    nodeOrder: 0,
    scriptStr:
      'public Object execute(Map<String, Object> commonParam) {\n    SystemUser systemUser =  $modalInputValues#<mi-tag>getSystemUserByTenantIdAndUserUUID</mi-tag><mi-name>获取人员信息</mi-name><mi-vals>{"tenantId":12345678,"userUUID":"Knight"}</mi-vals>;\n    return systemUser.getLoginName() + "发送的测试消息";\n}\n',
    createTime: "2026-01-27 00:00:00",
    updateTime: "2026-01-27 00:00:00",
    executionType: "normalExecution",
    codeDescription:
      "处理循环依赖节点脚本，返回的是List类型结果，后面执行的脚本",
    scriptPrefixStr:
      "/***Cm-OnlyReadCode-START***/\n/***Cm-OnlyReadCode-Title#处理循环依赖节点脚本***/\nimport java.util.*;\n/**\n * 主要应对处理需要循环执行的场景（具体可以处理对象与对象之间的N:N的关系），例如：B对象需要根据A对象里的明细表数据新增对象，A与B的关系就是1:N\n * 1、入口方法固定为 public List<Object> execute(Map<String, Object> commonParams)\n *      commonParams：公共参数\n * 2、返回值为List类型，不限定为何种对象的List，但是定义什么类型，就得在上下文引用的地方保持一致\n */\n/***Cm-OnlyReadCode-END***/\n",
    scriptSuffixStr: "/***Code-END***/\n",
    completeScriptStr:
      '/***Cm-OnlyReadCode-START***/\n/***Cm-OnlyReadCode-Title#处理循环依赖节点脚本***/\nimport java.util.*;\n/**\n * 主要应对处理需要循环执行的场景（具体可以处理对象与对象之间的N:N的关系），例如：B对象需要根据A对象里的明细表数据新增对象，A与B的关系就是1:N\n * 1、入口方法固定为 public List<Object> execute(Map<String, Object> commonParams)\n *      commonParams：公共参数\n * 2、返回值为List类型，不限定为何种对象的List，但是定义什么类型，就得在上下文引用的地方保持一致\n */\n/***Cm-OnlyReadCode-END***/\npublic Object execute(Map<String, Object> commonParam) {\n    SystemUser systemUser =  $modalInputValues#<mi-tag>getSystemUserByTenantIdAndUserUUID</mi-tag><mi-name>获取人员信息</mi-name><mi-vals>{"tenantId":12345678,"userUUID":"Knight"}</mi-vals>;\n    return systemUser.getLoginName() + "发送的测试消息";\n}\n/***Code-END***/\n',
    contextSourceList: [],
    executeMethodName: "execute",
    staticPlaceholderMap: {},
    statiContextVariablesMap: null,
    withNextNodeScriptResultLogic: "single",
  });
  const [editTemplate, setEditTemplate] = useState<any>(null);
  // 打开流程标题代码编辑器
  const [openProcessSubjectEditor, setOpenProcessSubjectEditor] =
    useState<any>(false);
  // 处理流程模板删除
  const handleDeleteProcessTemplate = async (record: any) => {
    try {
      Modal.confirm({
        title: "确认删除该流程模板吗？",
        okText: "确认",
        okType: "danger",
        onOk: async () => {
          const res: any = await ProcessApi.deleteProcessTemplate({
            id: record.id,
          });
          if (res.code === "200") {
            message.success("删除成功");
            processTableRef.current?.reload();
          }
        },
      });
    } catch (error) {
      message.error("删除失败");
    }
  };
  const columns = [
    {
      title: "模板名称",
      dataIndex: "processTemplateName",
      key: "processTemplateName",
    },
    {
      title: "模板描述",
      dataIndex: "description",
      key: "description",
    },
    {
      title: "是否仅流程参与人可见关联对象数据",
      dataIndex: "advancedConfig",
      key: "advancedConfig",
      render: (text: any, record: any) => (
        <span>
          {record.advancedConfig.sendNodeApprovalResultToInitiator
            ? "是"
            : "否"}
        </span>
      ),
    },
    {
      title: "是否将流程处理结果发送给发起人",
      dataIndex: "advancedConfig",
      key: "advancedConfig",
      render: (text: any, record: any) => (
        <span>
          {record.advancedConfig.sendProcessedApprovalResultToInitiator
            ? "是"
            : "否"}
        </span>
      ),
    },
    {
      title: "是否仅流程参与人可见关联对象数据",
      dataIndex: "advancedConfig",
      key: "advancedConfig",
      render: (text: any, record: any) => (
        <span>
          {record.advancedConfig.onlyProcessParticipantsSeeAssociatedObjectData
            ? "是"
            : "否"}
        </span>
      ),
    },
    {
      title: "操作",
      dataIndex: "operation",
      key: "operation",
      search: false,
      render: (text: any, record: any) => (
        <Space>
          <Button
            type="link"
            onClick={() => {
              setEditOpen(true);
              setEditTemplate(record);
            }}
          >
            编辑
          </Button>
          <Button
            type="link"
            danger
            onClick={() => handleDeleteProcessTemplate(record)}
          >
            删除
          </Button>
        </Space>
      ),
    },
  ];
  const [initiationCondition, setInitiationCondition] = useState<any>({
    codeId: "scriptTextB",
    codeName: "测试节点脚本B",
    language: "java",
    nodeType: "normal",
    nodeOrder: 1,
    scriptStr:
      'public Object execute(Map<String, Object> commonParam) {\n    SystemUser systemUser =  $modalInputValues#<mi-tag>getSystemUserByTenantIdAndUserUUID</mi-tag><mi-name>获取人员信息</mi-name><mi-vals>{"tenantId":12345678,"userUUID":"Knight"}</mi-vals>;\n    return systemUser.getLoginName().contains("Knight")\n}\n',
    createTime: "2026-01-26 22:51:31",
    updateTime: "2026-01-26 22:51:31",
    executionType: "normalExecution",
    codeDescription:
      "处理循环依赖节点脚本，返回的是List类型结果，后面执行的脚本",
    scriptPrefixStr:
      "/***Cm-OnlyReadCode-START***/\n/***Cm-OnlyReadCode-Title#处理循环依赖节点脚本***/\nimport java.util.*;\n/**\n * 主要应对处理需要循环执行的场景（具体可以处理对象与对象之间的N:N的关系），例如：B对象需要根据A对象里的明细表数据新增对象，A与B的关系就是1:N\n * 1、入口方法固定为 public List<Object> execute(Map<String, Object> commonParams)\n *      commonParams：公共参数\n * 2、返回值为List类型，不限定为何种对象的List，但是定义什么类型，就得在上下文引用的地方保持一致\n */\n/***Cm-OnlyReadCode-END***/\n",
    scriptSuffixStr: "/***Code-END***/\n",
    completeScriptStr:
      '/***Cm-OnlyReadCode-START***/\n/***Cm-OnlyReadCode-Title#处理循环依赖节点脚本***/\nimport java.util.*;\n/**\n * 主要应对处理需要循环执行的场景（具体可以处理对象与对象之间的N:N的关系），例如：B对象需要根据A对象里的明细表数据新增对象，A与B的关系就是1:N\n * 1、入口方法固定为 public List<Object> execute(Map<String, Object> commonParams)\n *      commonParams：公共参数\n * 2、返回值为List类型，不限定为何种对象的List，但是定义什么类型，就得在上下文引用的地方保持一致\n */\n/***Cm-OnlyReadCode-END***/\npublic Object execute(Map<String, Object> commonParam) {\n    SystemUser systemUser =  $modalInputValues#<mi-tag>getSystemUserByTenantIdAndUserUUID</mi-tag><mi-name>获取人员信息</mi-name><mi-vals>{"tenantId":12345678,"userUUID":"Knight"}</mi-vals>;\n    return systemUser.getLoginName().contains("Knight")\n}\n/***Code-END***/\n',
    contextSourceList: [],
    executeMethodName: "execute",
    staticPlaceholderMap: {},
    withNextNodeScriptResultLogic: "single",
  });
  // 打开initiationCondition代码编辑器
  const [openInitiationConditionEditor, setOpenInitiationConditionEditor] =
    useState<any>(false);
  const [objectList, setObjectList] = useState<any>([]);
  const [selectedObject, setSelectedObject] = useState<any>({});
  // 获取对象列表
  const getObjectList = async () => {
    const res: any = await objectApi.getObjectListToApplication({
      page: 1,
      size: 10,
      filterConditionList: [],
    });
    if (res.code === "200") {
      setObjectList(res?.data?.list ?? []);
    }
  };
  useEffect(() => {
    getObjectList();
  }, []);
  return (
    <>
      <PageContainer>
        <ProTable
          columns={columns}
          actionRef={processTableRef}
          toolbar={{
            title: "流程模板管理",
            actions: [
              <Button type="primary" onClick={() => setOpen(true)} key="add">
                <MyIcon iconName="nova-plus" /> 模板
              </Button>,
            ],
          }}
          request={async (params: any) => {
            const res: any = await ProcessApi.getProcessTemplateList({
              page: params?.page,
              size: params?.size,
              filterConditionList: params?.filterConditionList,
            });
            return {
              success: res?.code === "200",
              data: res?.data?.list ?? [],
              total: res?.data?.total ?? 0,
            };
          }}
        />
        {/* 新增弹窗 */}
        <Drawer
          title="新增流程模板"
          width={"100%"}
          destroyOnHidden
          onClose={() => setOpen(false)}
          open={open}
          extra={[
            <div
              onClick={() => setOpen(false)}
              className="cursor-pointer"
              key="cancel"
            >
              <MyIcon iconName="nova-guanbi" />
            </div>,
          ]}
          closable={false}
        >
          <StepsForm<{
            name: string;
          }>
            formProps={{
              validateMessages: {
                required: "此项为必填项",
              },
            }}
            current={current}
            onCurrentChange={setCurrent}
            onFinish={async (values: any) => {
              const payload = {
                coId: values.coId,
                coFormViewId: values?.coFormView?.id,
                associatedCoInfo: {
                  coId: values.coId,
                  coName: selectedObject?.objectName,
                  coTableName: selectedObject?.tableName,
                  coFormViewId: values?.coFormView?.id,
                  coFormViewName: values?.coFormView?.coFormViewName,
                  coListViewId: values?.coListView?.id,
                  coListViewName: values?.coListView?.coListViewName,
                  coDetailViewId: values?.coDetailView?.id,
                  coDetailViewName: values?.coDetailView?.coDetailViewName,
                },
                processTemplateName: values?.processTemplateName,
                processNodesContent: nodeConfig,
                advancedConfig: {
                  onlyProcessParticipantsSeeAssociatedObjectData:
                    values.onlyProcessParticipantsSeeAssociatedObjectData,
                  sendNodeApprovalResultToInitiator:
                    values.sendNodeApprovalResultToInitiator,
                  sendProcessedApprovalResultToInitiator:
                    values.sendProcessedApprovalResultToInitiator,
                },
                serialNumberTemplate: values?.serialNumberTemplate,
                initiationType: values?.initiationType,
                processSubjectTemplate: processSubjectTemplate,
                initiationCondition: initiationCondition,
                status: "ENABLED",
                description: values?.description ?? "",
              };
              const res: any = await ProcessApi.addProcessTemplate(payload);
              if (res.code === "200") {
                message.success("创建成功");
                setOpen(false);
              } else {
                message.error(res?.message ?? "创建失败");
              }

              return Promise.resolve(true);
            }}
          >
            <StepsForm.StepForm<{
              name: string;
            }>
              name="base"
              title="创建模板"
              stepProps={{
                description: "填写基本信息",
              }}
            >
              <ProFormText
                name="processTemplateName"
                label="模板名称"
                width="md"
                tooltip="最长为 24 位，用于标定的唯一 id"
                placeholder="请输入名称"
                rules={[{ required: true }]}
              />
              <ProFormSelect
                name="coId"
                label="自定义对象信息"
                width="md"
                tooltip="最长为 24 位，用于标定的唯一 id"
                placeholder="请输入名称"
                options={objectList.map((item: any) => ({
                  label: item.objectName,
                  value: item.id,
                }))}
                rules={[{ required: true }]}
                onChange={async (coId: any) => {
                  if (coId) {
                    const res: any = await objectApi.getObjectById({
                      coId,
                      body: [
                        "CoFormView",
                        "CustomTable",
                        "CoListView",
                        "CoDetailView",
                      ],
                    });
                    setSelectedObject(res?.data ?? {});
                  }
                }}
              />

              <ProFormDependency name={["coId"]}>
                {({ coId }) =>
                  coId && (
                    <>
                      <ProFormSelect
                        name="coFormView"
                        label="对象表单视图"
                        width="md"
                        placeholder="请输入名称"
                        fieldProps={{
                          labelInValue: true,
                          fieldNames: {
                            label: "coFormViewName",
                            value: "id",
                          },
                        }}
                        options={selectedObject?.coFormViewList}
                        rules={[{ required: true }]}
                      />
                      <ProFormSelect
                        name="coListView"
                        label="对象列表视图"
                        width="md"
                        placeholder="请输入名称"
                        fieldProps={{
                          labelInValue: true,
                          fieldNames: {
                            label: "coListViewName",
                            value: "id",
                          },
                        }}
                        options={selectedObject?.coListViewList}
                      />
                      <ProFormSelect
                        key={coId}
                        name="coDetailView"
                        label="对象详情视图"
                        width="md"
                        placeholder="请输入名称"
                        fieldProps={{
                          labelInValue: true,
                          fieldNames: {
                            label: "coDetailViewName",
                            value: "id",
                          },
                        }}
                        options={selectedObject?.coDetailViewList}
                      />
                    </>
                  )
                }
              </ProFormDependency>
              <AddressBook label="发起人身份" placeholder="请选择发起人身份" />
              <ProFormTextArea
                name="description"
                label="描述信息"
                placeholder="请输入描述信息"
              />
            </StepsForm.StepForm>
            <StepsForm.StepForm<{
              checkbox: string;
            }>
              name="event"
              title="配置模板"
              stepProps={{
                description: "这里配置模板",
              }}
            >
              <div className="w-[80vw] h-[68vh]">
                <ProcessDesign
                  nodeConfig={nodeConfig}
                  setNodeConfig={setNodeConfig}
                />
              </div>
            </StepsForm.StepForm>
            <StepsForm.StepForm<{
              checkbox: string;
            }>
              name="condition"
              title="发起条件"
              stepProps={{
                description: "这里配置发起条件",
              }}
            >
              <ProFormSelect
                name="initiationType"
                label="发起条件类型"
                options={[
                  {
                    label: "人为发起",
                    value: "humanInitiative",
                  },
                ]}
              />
              <div className="flex flex-col gap-2 ">
                <Button
                  type="primary"
                  onClick={() => {
                    setOpenProcessSubjectEditor(true);
                  }}
                >
                  编辑流程标题模板
                </Button>
                <CommonCodeEditor
                  openCodeEditor={openProcessSubjectEditor}
                  setOpenCodeEditor={setOpenProcessSubjectEditor}
                  // 静态上下文源列表
                  staticContextSourceList={
                    processSubjectTemplate?.contextSourceList || []
                  }
                  // 尽量不要以太简单的内容作为脚本前缀或后缀，免得在编辑代码过程中出现不可写入的问题
                  mixScriptNode={processSubjectTemplate}
                  submitCallback={(newMixScriptNode: any) => {
                    setProcessSubjectTemplate(null);
                    setOpenProcessSubjectEditor(false);
                  }}
                  checkCodeCallback={(
                    code: string,
                    logger: (...message: any) => void,
                    mixScriptNode: any,
                    contextSourceList: any
                  ) => {
                    if (
                      mixScriptNode?.language === "typescript" ||
                      mixScriptNode?.language === "tsx"
                    ) {
                      const compileTypeScriptUtils = "";
                    } else if (mixScriptNode?.language === "java") {
                      // 请求/api/restful/script/mixScriptExecution/validateMixScriptNodeScript
                    }
                  }}
                  dependencyCallbackFunction={{}}
                />
                <Button
                  className="mt-2"
                  type="primary"
                  onClick={() => {
                    setOpenInitiationConditionEditor(true);
                  }}
                >
                  编辑流程发起条件
                </Button>
                <CommonCodeEditor
                  openCodeEditor={openInitiationConditionEditor}
                  setOpenCodeEditor={setOpenInitiationConditionEditor}
                  // 静态上下文源列表
                  staticContextSourceList={
                    initiationCondition?.contextSourceList || []
                  }
                  // 尽量不要以太简单的内容作为脚本前缀或后缀，免得在编辑代码过程中出现不可写入的问题
                  mixScriptNode={initiationCondition}
                  submitCallback={(newMixScriptNode: any) => {
                    setInitiationCondition(null);
                    setOpenInitiationConditionEditor(false);
                  }}
                  checkCodeCallback={(
                    code: string,
                    logger: (...message: any) => void,
                    mixScriptNode: any,
                    contextSourceList: any
                  ) => {
                    if (
                      mixScriptNode?.language === "typescript" ||
                      mixScriptNode?.language === "tsx"
                    ) {
                      const compileTypeScriptUtils = "";
                    } else if (mixScriptNode?.language === "java") {
                      // 请求/api/restful/script/mixScriptExecution/validateMixScriptNodeScript
                    }
                  }}
                  dependencyCallbackFunction={{}}
                />
              </div>
              <ProFormSwitch
                name="onlyProcessParticipantsSeeAssociatedObjectData"
                label="是否仅流程参与人可见关联对象数据"
              />
              <ProFormSwitch
                name="sendNodeApprovalResultToInitiator"
                label="是否将节点审批结果发送给发起人"
              />
              <ProFormSwitch
                name="sendProcessedApprovalResultToInitiator"
                label="是否将流程处理结果发送给发起人"
              />
            </StepsForm.StepForm>
          </StepsForm>
        </Drawer>
        {/* 编辑弹窗 */}
        <Drawer
          title="编辑流程模板"
          width={"100%"}
          destroyOnHidden
          onClose={() => setEditOpen(false)}
          open={editOpen}
          extra={[
            <div
              onClick={() => setEditOpen(false)}
              className="cursor-pointer"
              key="cancel"
            >
              <MyIcon iconName="nova-guanbi" />
            </div>,
          ]}
          closable={false}
        >
          <StepsForm<{
            name: string;
          }>
            formProps={{
              validateMessages: {
                required: "此项为必填项",
              },
            }}
            current={current}
            onCurrentChange={setCurrent}
            onFinish={async (values: any) => {
              const payload = {
                coId: values.coId,
                coFormViewId: values?.coFormView?.id,
                associatedCoInfo: {
                  coId: values.coId,
                  coName: selectedObject?.objectName,
                  coTableName: selectedObject?.tableName,
                  coFormViewId: values?.coFormView?.id,
                  coFormViewName: values?.coFormView?.coFormViewName,
                  coListViewId: values?.coListView?.id,
                  coListViewName: values?.coListView?.coListViewName,
                  coDetailViewId: values?.coDetailView?.id,
                  coDetailViewName: values?.coDetailView?.coDetailViewName,
                },
                processTemplateName: values?.processTemplateName,
                processNodesContent: nodeConfig,
                advancedConfig: {
                  onlyProcessParticipantsSeeAssociatedObjectData:
                    values.onlyProcessParticipantsSeeAssociatedObjectData,
                  sendNodeApprovalResultToInitiator:
                    values.sendNodeApprovalResultToInitiator,
                  sendProcessedApprovalResultToInitiator:
                    values.sendProcessedApprovalResultToInitiator,
                },
                serialNumberTemplate: values?.serialNumberTemplate,
                initiationType: values?.initiationType,
                processSubjectTemplate: processSubjectTemplate,
                initiationCondition: initiationCondition,
                status: "ENABLED",
                description: values?.description ?? "",
              };
              const res: any = await ProcessApi.addProcessTemplate(payload);
              if (res.code === "200") {
                message.success("创建成功");
                setOpen(false);
              } else {
                message.error(res?.message ?? "创建失败");
              }

              return Promise.resolve(true);
            }}
          >
            <StepsForm.StepForm<{
              name: string;
            }>
              name="base"
              title="创建模板"
              stepProps={{
                description: "填写基本信息",
              }}
              initialValues={editTemplate}
            >
              <ProFormText
                name="processTemplateName"
                label="模板名称"
                width="md"
                tooltip="最长为 24 位，用于标定的唯一 id"
                placeholder="请输入名称"
                rules={[{ required: true }]}
              />
              <ProFormSelect
                name="coId"
                label="自定义对象信息"
                width="md"
                tooltip="最长为 24 位，用于标定的唯一 id"
                placeholder="请输入名称"
                options={objectList.map((item: any) => ({
                  label: item.objectName,
                  value: item.id,
                }))}
                rules={[{ required: true }]}
                onChange={async (coId: any) => {
                  if (coId) {
                    const res: any = await objectApi.getObjectById({
                      coId,
                      body: [
                        "CoFormView",
                        "CustomTable",
                        "CoListView",
                        "CoDetailView",
                      ],
                    });
                    setSelectedObject(res?.data ?? {});
                  }
                }}
              />

              <ProFormDependency name={["coId"]}>
                {({ coId }) =>
                  coId && (
                    <>
                      <ProFormSelect
                        name="coFormView"
                        label="对象表单视图"
                        width="md"
                        placeholder="请输入名称"
                        fieldProps={{
                          labelInValue: true,
                          fieldNames: {
                            label: "coFormViewName",
                            value: "id",
                          },
                        }}
                        options={selectedObject?.coFormViewList}
                        rules={[{ required: true }]}
                      />
                      <ProFormSelect
                        name="coListView"
                        label="对象列表视图"
                        width="md"
                        placeholder="请输入名称"
                        fieldProps={{
                          labelInValue: true,
                          fieldNames: {
                            label: "coListViewName",
                            value: "id",
                          },
                        }}
                        options={selectedObject?.coListViewList}
                      />
                      <ProFormSelect
                        key={coId}
                        name="coDetailView"
                        label="对象详情视图"
                        width="md"
                        placeholder="请输入名称"
                        fieldProps={{
                          labelInValue: true,
                          fieldNames: {
                            label: "coDetailViewName",
                            value: "id",
                          },
                        }}
                        options={selectedObject?.coDetailViewList}
                      />
                    </>
                  )
                }
              </ProFormDependency>
              <AddressBook label="发起人身份" placeholder="请选择发起人身份" />
              <ProFormTextArea
                name="description"
                label="描述信息"
                placeholder="请输入描述信息"
              />
            </StepsForm.StepForm>
            <StepsForm.StepForm<{
              checkbox: string;
            }>
              name="event"
              title="配置模板"
              stepProps={{
                description: "这里配置模板",
              }}
            >
              <div className="w-[80vw] h-[68vh]">
                <ProcessDesign
                  nodeConfig={nodeConfig}
                  setNodeConfig={setNodeConfig}
                />
              </div>
            </StepsForm.StepForm>
            <StepsForm.StepForm<{
              checkbox: string;
            }>
              name="condition"
              title="发起条件"
              stepProps={{
                description: "这里配置发起条件",
              }}
              initialValues={editTemplate}
            >
              <ProFormSelect
                name="initiationType"
                label="发起条件类型"
                options={[
                  {
                    label: "人为发起",
                    value: "humanInitiative",
                  },
                ]}
              />
              <div className="flex flex-col gap-2 ">
                <Button
                  type="primary"
                  onClick={() => {
                    setOpenProcessSubjectEditor(true);
                  }}
                >
                  编辑流程标题模板
                </Button>
                <CommonCodeEditor
                  openCodeEditor={openProcessSubjectEditor}
                  setOpenCodeEditor={setOpenProcessSubjectEditor}
                  // 静态上下文源列表
                  staticContextSourceList={
                    processSubjectTemplate?.contextSourceList || []
                  }
                  // 尽量不要以太简单的内容作为脚本前缀或后缀，免得在编辑代码过程中出现不可写入的问题
                  mixScriptNode={processSubjectTemplate}
                  submitCallback={(newMixScriptNode: any) => {
                    setProcessSubjectTemplate(null);
                    setOpenProcessSubjectEditor(false);
                  }}
                  checkCodeCallback={(
                    code: string,
                    logger: (...message: any) => void,
                    mixScriptNode: any,
                    contextSourceList: any
                  ) => {
                    if (
                      mixScriptNode?.language === "typescript" ||
                      mixScriptNode?.language === "tsx"
                    ) {
                      const compileTypeScriptUtils = "";
                    } else if (mixScriptNode?.language === "java") {
                      // 请求/api/restful/script/mixScriptExecution/validateMixScriptNodeScript
                    }
                  }}
                  dependencyCallbackFunction={{}}
                />
                <Button
                  className="mt-2"
                  type="primary"
                  onClick={() => {
                    setOpenInitiationConditionEditor(true);
                  }}
                >
                  编辑流程发起条件
                </Button>
                <CommonCodeEditor
                  openCodeEditor={openInitiationConditionEditor}
                  setOpenCodeEditor={setOpenInitiationConditionEditor}
                  // 静态上下文源列表
                  staticContextSourceList={
                    initiationCondition?.contextSourceList || []
                  }
                  // 尽量不要以太简单的内容作为脚本前缀或后缀，免得在编辑代码过程中出现不可写入的问题
                  mixScriptNode={initiationCondition}
                  submitCallback={(newMixScriptNode: any) => {
                    setInitiationCondition(null);
                    setOpenInitiationConditionEditor(false);
                  }}
                  checkCodeCallback={(
                    code: string,
                    logger: (...message: any) => void,
                    mixScriptNode: any,
                    contextSourceList: any
                  ) => {
                    if (
                      mixScriptNode?.language === "typescript" ||
                      mixScriptNode?.language === "tsx"
                    ) {
                      const compileTypeScriptUtils = "";
                    } else if (mixScriptNode?.language === "java") {
                      // 请求/api/restful/script/mixScriptExecution/validateMixScriptNodeScript
                    }
                  }}
                  dependencyCallbackFunction={{}}
                />
              </div>
              <ProFormSwitch
                name="onlyProcessParticipantsSeeAssociatedObjectData"
                label="是否仅流程参与人可见关联对象数据"
              />
              <ProFormSwitch
                name="sendNodeApprovalResultToInitiator"
                label="是否将节点审批结果发送给发起人"
              />
              <ProFormSwitch
                name="sendProcessedApprovalResultToInitiator"
                label="是否将流程处理结果发送给发起人"
              />
            </StepsForm.StepForm>
          </StepsForm>
        </Drawer>
      </PageContainer>
    </>
  );
};
export default ProcessTemplate;
