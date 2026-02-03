import { applicationApi } from "@/api/methods/application";
import EventApi from "@/api/methods/event";
import objectApi from "@/api/methods/object";
import ObjectSelect from "@/components/DynamicComponent/components/PC/ObjectSelect";
import MyIcon from "@/components/MyIcon";
import { PlusOutlined } from "@ant-design/icons";
import {
  ModalForm,
  ProCard,
  ProForm,
  ProFormGroup,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
  ProTable,
} from "@ant-design/pro-components";
import { useLocation, useModel } from "@umijs/max";
import {
  addEdge,
  Background,
  Controls,
  ReactFlow,
  useEdgesState,
  useNodesState,
} from "@xyflow/react";
import {
  Button,
  Collapse,
  Empty,
  Form,
  message,
  Modal,
  Space,
  Table,
  TableColumnProps,
} from "antd";
import { forwardRef, useCallback, useEffect, useRef, useState } from "react";
import InputNode from "./components/input";
import OutputNode from "./components/output";
import "./index.less";
const nodeTypes = {
  inputType: InputNode,
  outputType: OutputNode,
};
const TRIGGERING_TIMING_OPTIONS = [
  {
    value: "OBJECT_CREATE",
    label: "对象新增",
  },
  {
    value: "OBJECT_UPDATE",
    label: "对象更新",
  },
  {
    value: "OBJECT_DELETE",
    label: "对象删除",
  },
];
const Relationship = () => {
  const { search } = useLocation();
  const appId = new URLSearchParams(search).get("appId");
  const { selectedObject } = useModel("object");

  const [appListInfo, setAppListInfo] = useState<any>([]);

  const [scriptList, setScriptList] = useState<any>([]);
  const [triggerSceneList, setTriggerSceneList] = useState<any>([]);
  const [actionForm] = Form.useForm();
  const [actionList, setActionList] = useState<any>([]);
  const screenTableRef = useRef<any>(null);
  // 所有应用信息
  const getAllAppInfo = useCallback(async () => {
    try {
      const res: any = await applicationApi.getApplicationAllList();
      setAppListInfo(res?.data.objInfoList);
    } catch (err) {
      console.log(err);
    }
  }, []);

  // 获取所有的脚本链
  const getAllScriptChain = useCallback(async () => {
    try {
      const res: any = await EventApi.getEventList({
        pageNum: 1,
        pageSize: 10,
        filterConditionList: [],
      });
      setScriptList(res?.data?.list);
    } catch (err) {
      console.log(err);
    }
  }, []);

  const actionColumns = [
    {
      title: "序列",
      dataIndex: "index",
      key: "index",
      hideInSearch: true,
      render: (text: any, record: TableColumnProps, index: number) => index + 1,
    },
    {
      title: "名称",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "动作类型",
      dataIndex: "action",
      key: "action",
    },

    {
      title: "更新时间",
      dataIndex: "updated_at",
      key: "updated_at",
    },
    {
      title: "创建时间",
      dataIndex: "created_at",
      key: "created_at",
    },
  ];
  // 删除对象触发场景
  const deleteObjectTriggerScene = async (record: any) => {
    Modal.confirm({
      title: "确认删除对象触发场景吗？",
      okText: "确认",
      okType: "danger",
      onOk: async () => {
        const res: any = await objectApi.deleteObjectTriggerScene({
          id: record.id,
        });
        if (res.code === "200") {
          message.success("删除成功");
          screenTableRef.current?.reload();
        }
        return res.code === "200";
      },
    });
  };
  // 对象触发场景列表
  const screenColumns = [
    {
      title: "序列",
      dataIndex: "index",
      key: "index",
      hideInSearch: true,
      render: (text: any, record: TableColumnProps, index: number) => index + 1,
    },
    {
      title: "名称",
      dataIndex: "sourceName",
      key: "sourceName",
    },
    {
      title: "触发时机",
      dataIndex: "triggeringTiming",
      key: "triggeringTiming",
      render: (text: any, record: any) => {
        return TRIGGERING_TIMING_OPTIONS.find(
          (item: any) => item.value === text
        )?.label;
      },
    },
    {
      title: "更新时间",
      dataIndex: "updateTime",
      key: "updateTime",
    },
    {
      title: "创建时间",
      dataIndex: "createTime",
      key: "createTime",
    },
    {
      title: "操作",
      dataIndex: "operation",
      key: "operation",
      search: false,
      render: (text: any, record: any) => (
        <Space>
          <ModalForm
            title="编辑触发场景"
            form={actionForm}
            initialValues={{
              ...record,
              triggerMixScriptChains: record?.triggerMixScriptChains.map(
                (item: any) => ({
                  label: item.mixScriptChainName,
                  value: item.id,
                  key: item.id,
                })
              ),
            }}
            onFinish={async (values) => {
              const res: any = await objectApi.updateObjectTriggerScene({
                id: record.id,
                ...values,
                triggerMixScriptChains: values?.triggerMixScriptChains.map(
                  (item: any) => ({
                    id: item.id,
                    mixScriptChainName: item.mixScriptChainName,
                    resultType: item.resultType,
                  })
                ),
              });
              if (res.code === "200") {
                message.success("更新成功");
                screenTableRef.current?.reload();
              }
              return res.code === "200";
            }}
            trigger={
              <Button type="link" onClick={() => {}}>
                编辑
              </Button>
            }
          >
            <ProFormGroup>
              <ProFormText width="md" name="sourceName" label="触发场景名称" />
              <ProFormText
                width="md"
                name="sourceClass"
                label="触发场景类名"
                disabled
                initialValue={"com.xz.jc.products.object.entity.CustomObject"}
              />
            </ProFormGroup>
            <ProFormGroup>
              <ProFormSelect
                width="md"
                name="triggeringTiming"
                label="触发时机"
                options={TRIGGERING_TIMING_OPTIONS}
              />
              <ProFormSelect
                width="md"
                name="triggerMixScriptChains"
                label="脚本链"
                mode="multiple"
                fieldProps={{
                  labelInValue: true, // 开启后 value 为 { key, label, value } 格式
                  fieldNames: {
                    label: "mixScriptChainName", // 自定义 options 中显示标签的字段
                    value: "id", // 自定义 options 中值的字段
                  },
                }}
                options={scriptList}
                placeholder="请选择脚本链"
              />
            </ProFormGroup>
          </ModalForm>

          <Button
            type="link"
            danger
            onClick={() => deleteObjectTriggerScene(record)}
          >
            删除
          </Button>
        </Space>
      ),
    },
  ];
  useEffect(() => {
    getAllAppInfo();
    getAllScriptChain();
  }, []);

  const ReactFlowComponent = forwardRef((props, ref) => {
    const [collapsed, setCollapsed] = useState(false);
    const [nodes, setNodes, onNodesChange]: any = useNodesState([
      {
        id: `${selectedObject?.id}`,
        position: { x: 0, y: 0 },
        data: {
          label: selectedObject?.objectName,
          ...selectedObject,
          isNotDeletable: true,
        },
        type: "inputType",
      },
    ]);
    const [reactFlowInstance, setReactFlowInstance]: any = useState(null);
    const [edges, setEdges, onEdgesChange]: any = useEdgesState([]);
    // 处理所有应用item
    const handleItems = () =>
      appListInfo?.map((item: any) => ({
        key: item?.id,
        label: (
          <div className="flex items-center justify-between gap-2">
            <span>{item?.applicationName}</span>
            {appId === item?.id && (
              <span className="text-gray-400">(当前应用)</span>
            )}
          </div>
        ),
        children: (
          <>
            {item?.customObjectList?.length ? (
              <div className="grid grid-cols-5 gap-4">
                {item?.customObjectList?.map((form: any) => (
                  <div
                    className={`flex flex-col items-center gap-2 ${
                      nodes.find((node: any) => node.id === form?.id)
                        ? "cursor-not-allowed opacity-50"
                        : "cursor-pointer"
                    }`}
                    key={form?.id}
                    draggable={
                      nodes.find((node: any) => node.id === form?.id)
                        ? false
                        : true
                    }
                    onDragStart={(e) => {
                      e.dataTransfer.setData(
                        "text/plain",
                        JSON.stringify(form)
                      );
                    }}
                  >
                    <MyIcon iconName="nova-gform" size={30} />
                    <p>{form?.objectName}</p>
                  </div>
                ))}
              </div>
            ) : (
              <Empty />
            )}
          </>
        ),
      })) || [];
    const onDragEnd = (e: any) => {
      const data = JSON.parse(e.dataTransfer.getData("text/plain"));
      const node = {
        id: data.id,
        type: "outputType",
        position: reactFlowInstance?.screenToFlowPosition({
          x: e.clientX,
          y: e.clientY,
        }),
        data: {
          ...data,
        },
      };

      setNodes((nds: any) => [...nds, node]);
      setEdges((eds: any) =>
        addEdge(
          {
            id: `${selectedObject?.id}-${data?.id}`,
            source: `${selectedObject?.id}`,
            target: `${data?.id}`,
            type: "smoothstep",
            animated: true,
          },
          eds
        )
      );
    };
    return (
      <ReactFlow
        fitView
        nodeTypes={nodeTypes}
        style={{
          backgroundColor: "rgba(235, 235,235, 0.5)",
        }}
        onInit={setReactFlowInstance}
        onDrop={onDragEnd}
        onDragOver={(e) => {
          e.preventDefault();
        }}
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
      >
        <Background />
        <Controls />
        {/* <MiniMap /> */}
        <div
          className={`absolute top-0 right-0 w-2/5 h-full bg-white z-10 transition-all duration-300 ${
            collapsed ? "translate-x-[100%]" : "translate-x-0"
          }`}
        >
          {/* 头部 */}
          <div className="flex justify-between items-center px-4 py-2 border-b border-solid border-gray-100">
            <div className="font-bold">关系设置</div>
          </div>
          {/* 内容 */}
          <div className="h-[calc(100%-48px)] overflow-auto">
            <Collapse ghost items={appListInfo?.length ? handleItems() : []} />
          </div>
          {/* 折叠/展开 */}
          <div className="absolute w-10 top-1/2 left-0 transform -translate-y-1/2 -translate-x-[100%]">
            <div
              className="absolute top-1/2 right-0 transform -translate-y-1/2 cursor-pointer flex items-center justify-end h-full w-full"
              onClick={() => setCollapsed(!collapsed)}
            >
              {collapsed ? (
                <MyIcon iconName="nova-zhankai" size={20} />
              ) : (
                <MyIcon iconName="nova-shouqi" size={20} />
              )}
            </div>
            <div>
              <img
                src={require("@/assets/img/side.png")}
                draggable={false}
                alt=""
                className="w-full h-full select-none"
              />
            </div>
          </div>
        </div>
      </ReactFlow>
    );
  });
  return (
    <ProCard
      tabs={{
        items: [
          {
            label: `关系设置`,
            key: "setting",
            children: (
              <div className="w-full h-[500px] relative select-none">
                <ReactFlowComponent />
              </div>
            ),
          },
          {
            label: `触发动作`,
            key: "action",
            children: (
              <>
                <ProTable
                  columns={actionColumns}
                  form={{ labelAlign: "left" }}
                  className="action-table"
                  toolBarRender={() => [
                    <ModalForm<{
                      name: string;
                      company: string;
                    }>
                      title="触发动作"
                      trigger={
                        <Button type="primary" icon={<PlusOutlined />}>
                          动作
                        </Button>
                      }
                      autoFocusFirstInput
                      initialValues={{
                        actionType: "",
                      }}
                      form={actionForm}
                      modalProps={{
                        destroyOnHidden: true,
                        onCancel: () => console.log("run"),
                      }}
                      submitTimeout={2000}
                      onFinish={async (values: any) => {
                        const res: any = await objectApi.addObjectTriggerAction(
                          values
                        );
                        if (res.code === 200) {
                          message.success("新增成功");
                        }
                        return res.code === "200";
                      }}
                    >
                      <ProForm.Group>
                        <ProFormText
                          width="md"
                          name="actionName"
                          label="动作名称"
                          tooltip="最长为 24 位"
                          placeholder="请输入名称"
                        />

                        <ProFormSelect
                          width="md"
                          options={[
                            {
                              value: "add",
                              label: "新建",
                            },
                            {
                              value: "delete",
                              label: "删除",
                            },
                            {
                              value: "update",
                              label: "更新",
                            },
                            {
                              value: "query",
                              label: "查询",
                            },
                          ]}
                          name="actionType"
                          label="动作类型"
                        />
                      </ProForm.Group>
                      <ProFormTextArea name="actionDesc" label="动作描述" />
                      <ObjectSelect
                        title="目标表单"
                        label="目标表单"
                        placeholder="请选择目标表单"
                        multiple={false}
                        maxCount={1}
                        data={
                          appListInfo?.map((item: any) => ({
                            title: item?.appModuleName ?? "",
                            id: item?.appModuleId,
                            children:
                              item?.applicationList?.map((item: any) => ({
                                title: item?.formName || "",
                                id: item?.id,
                                originData: item,
                              })) || [],
                            originData: item,
                          })) || []
                        }
                      />

                      <ProFormText name="triggerMessage" label="触发消息模板" />
                      <p className="mb-2">目标字段</p>
                      <div className="mb-2">
                        <Table
                          columns={[
                            {
                              title: "字段名",
                              dataIndex: "fieldName",
                              key: "fieldName",
                            },
                            {
                              title: "运算符",
                              dataIndex: "operator",
                              key: "operator",
                            },
                            {
                              title: "值类型",
                              dataIndex: "valueType",
                              key: "valueType",
                            },
                            {
                              title: "值",
                              dataIndex: "value",
                              key: "value",
                            },
                            {
                              title: "操作",
                              dataIndex: "operation",
                              key: "operation",
                            },
                          ]}
                        />
                        <Button type="primary" block>
                          新增
                        </Button>
                      </div>
                      <ProForm.Group>
                        <ProFormSwitch
                          name="isSendMessage"
                          label="是否发送消息"
                        />
                        <ProFormSwitch
                          name="isBuildAssociation"
                          label="是否建立关联"
                        />
                        <ProFormSwitch
                          name="isLoopTrigger"
                          label="是否循环触发"
                        />
                      </ProForm.Group>
                    </ModalForm>,
                  ]}
                  request={async (params) => {
                    const res: any = await objectApi.getObjectTriggerActionList(
                      {
                        page: params.current,
                        size: params.pageSize,
                        filterConditionList: [
                          {
                            fieldName: "objectId",
                            operator: "equal",
                            valueType: "string",
                            value: selectedObject?.id,
                          },
                        ],
                      }
                    );
                    return {
                      success: res.code === "200",
                      list: res?.data?.list || [],
                      total: res?.data?.total || 0,
                    };
                  }}
                ></ProTable>
              </>
            ),
          },
          {
            label: `触发场景`,
            key: "scene",
            children: (
              <>
                <ProTable
                  columns={screenColumns}
                  form={{ labelAlign: "left" }}
                  className="action-table"
                  actionRef={screenTableRef}
                  toolBarRender={() => [
                    <ModalForm<{
                      name: string;
                      company: string;
                    }>
                      title="触发场景"
                      trigger={
                        <Button type="primary" icon={<PlusOutlined />}>
                          场景
                        </Button>
                      }
                      autoFocusFirstInput
                      initialValues={{
                        actionType: "",
                      }}
                      form={actionForm}
                      modalProps={{
                        destroyOnHidden: true,
                        onCancel: () => {},
                      }}
                      onFinish={async (values: any) => {
                        const payload = {
                          ...values,
                          sourceId: selectedObject?.id,
                          triggerMixScriptChains:
                            values?.triggerMixScriptChains?.map(
                              (item: any) => ({
                                id: item.id,
                                mixScriptChainName: item.mixScriptChainName,
                                resultType: item.resultType,
                              })
                            ),
                        };
                        const res: any = await objectApi.addObjectTriggerScene(
                          payload
                        );
                        if (res?.code === "200") {
                          message.success("新增成功");
                          screenTableRef.current?.reload();
                        }
                        return Promise.resolve(res.code === "200");
                      }}
                      submitTimeout={2000}
                    >
                      <ProFormGroup>
                        <ProFormText
                          width="md"
                          name="sourceName"
                          label="触发场景名称"
                        />
                        <ProFormText
                          width="md"
                          name="sourceClass"
                          label="触发场景类名"
                          disabled
                          initialValue={
                            "com.xz.jc.products.object.entity.CustomObject"
                          }
                        />
                      </ProFormGroup>
                      <ProFormGroup>
                        <ProFormSelect
                          width="md"
                          name="triggeringTiming"
                          label="触发时机"
                          options={TRIGGERING_TIMING_OPTIONS}
                        />
                        <ProFormSelect
                          width="md"
                          name="triggerMixScriptChains"
                          label="脚本链"
                          mode="multiple"
                          fieldProps={{
                            labelInValue: true,
                            fieldNames: {
                              label: "mixScriptChainName",
                              value: "id",
                            },
                          }}
                          options={scriptList}
                        />
                      </ProFormGroup>
                    </ModalForm>,
                  ]}
                  request={async (params: any) => {
                    const res: any = await objectApi.getObjectTriggerSceneList({
                      page: params.current,
                      size: params.pageSize,
                      filterConditionList: [],
                    });
                    return {
                      success: res?.code === "200",
                      data: res?.data?.list || [],
                      total: res?.data?.total || 0,
                    };
                  }}
                ></ProTable>
              </>
            ),
          },
        ],
        destroyOnHidden: true,
      }}
    />
  );
};
export default Relationship;
