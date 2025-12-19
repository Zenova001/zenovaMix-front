import { applicationApi } from "@/api/methods/application";
import ObjectSelect from "@/components/DynamicComponent/components/PC/ObjectSelect";
import MyIcon from "@/components/MyIcon";
import {
  ModalForm,
  ProCard,
  ProForm,
  ProFormGroup,
  ProFormSelect,
  ProFormText,
  ProTable,
} from "@ant-design/pro-components";
import { useModel } from "@umijs/max";
import {
  addEdge,
  Background,
  Controls,
  ReactFlow,
  useEdgesState,
  useNodesState,
} from "@xyflow/react";
import { Button, Collapse, Empty, Form, Table, TableColumnProps } from "antd";
import { useCallback, useEffect, useState } from "react";
import InputNode from "./components/input";
import OutputNode from "./components/output";
import "./index.less";
const nodeTypes = {
  inputType: InputNode,
  outputType: OutputNode,
};
const Relationship = (props: { currentApp: any; selectedForm: any }) => {
  const { currentApp, selectedForm } = props;
  const [collapsed, setCollapsed] = useState(false);
  const { initialState } = useModel("@@initialState");
  const [appListInfo, setAppListInfo] = useState<any>([]);
  const [actionMode, setActionMode] = useState<string>("");
  const userRBAC = initialState?.userRBAC;
  const [reactFlowInstance, setReactFlowInstance]: any = useState(null);
  const [nodes, setNodes, onNodesChange]: any = useNodesState([
    {
      id: `${selectedForm?.id}`,
      position: { x: 0, y: 0 },
      data: {
        label: selectedForm?.formName,
        ...selectedForm,
        isNotDeletable: true,
      },
      type: "inputType",
    },
  ]);
  const [edges, setEdges, onEdgesChange]: any = useEdgesState([]);
  const [actionForm] = Form.useForm();
  // 所有应用信息
  const getAllAppInfo = useCallback(async () => {
    try {
      const res: any = await applicationApi.getApplicationInfo({
        page: 1,
        size: 25,
        hrupIdList: userRBAC.hrupIdArray,
        filterConditionList: [
          {
            condition: "=",
            field: "1",
            logicalConnectionWord: "AND",
            value: "1",
          },
          {
            condition: "=",
            field: "status",
            logicalConnectionWord: "AND",
            value: "1",
          },
        ],
      });
      setAppListInfo(
        res?.list?.flatMap((item: any) => item?.applicationModuleList ?? [])
      );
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
      dataIndex: "screenName",
      key: "screenName",
    },
    {
      title: "触发时机",
      dataIndex: "triggerMode",
      key: "triggerMode",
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
  useEffect(() => {
    getAllAppInfo();
  }, []);
  // 处理所有应用item
  const handleItems = () => {
    return (
      appListInfo?.map((item: any) => ({
        key: item.appModuleId,
        label: (
          <div className="flex items-center justify-between gap-2">
            <span>{item?.appModuleName}</span>
            {currentApp?.appModuleId === item?.appModuleId && (
              <span className="text-gray-400">(当前应用)</span>
            )}
          </div>
        ),
        children: (
          <>
            {item?.applicationList.length ? (
              <div className="grid grid-cols-5 gap-4">
                {item?.applicationList
                  ?.filter((form: any) => form?.id !== selectedForm?.id)
                  ?.map((form: any) => (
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
                      <p>{form?.formName}</p>
                    </div>
                  ))}
              </div>
            ) : (
              <Empty />
            )}
          </>
        ),
      })) || []
    );
  };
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
          id: `${selectedForm?.id}-${data?.id}`,
          source: `${selectedForm?.id}`,
          target: `${data?.id}`,
          type: "smoothstep",
          animated: true,
        },
        eds
      )
    );
  };

  return (
    <ProCard
      tabs={{
        items: [
          {
            label: `关系设置`,
            key: "setting",
            children: (
              <div className="w-full h-[500px] relative select-none">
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
                      <Collapse
                        ghost
                        items={appListInfo?.length ? handleItems() : []}
                      />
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
                      trigger={<Button type="primary">新增</Button>}
                      autoFocusFirstInput
                      initialValues={{
                        actionType: "",
                      }}
                      form={actionForm}
                      modalProps={{
                        destroyOnClose: true,
                        onCancel: () => console.log("run"),
                      }}
                      submitTimeout={2000}
                    >
                      <ProForm.Group>
                        <ProFormText
                          width="md"
                          name="name"
                          label="名称"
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
                      <p>触发执行条件</p>
                      <ProFormText name="triggerMessage" label="触发消息模板" />
                      <p className="mb-2">目标字段</p>
                      <>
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
                      </>
                    </ModalForm>,
                  ]}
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
                  toolBarRender={() => [
                    <ModalForm<{
                      name: string;
                      company: string;
                    }>
                      title="触发场景"
                      trigger={<Button type="primary">新增</Button>}
                      autoFocusFirstInput
                      initialValues={{
                        actionType: "",
                      }}
                      form={actionForm}
                      modalProps={{
                        destroyOnClose: true,
                        onCancel: () => console.log("run"),
                      }}
                      submitTimeout={2000}
                    >
                      <ProFormGroup>
                        <ProFormText
                          width="md"
                          name="screenName"
                          label="触发场景名称"
                        />
                        <ProFormSelect
                          width="md"
                          name="triggerTime"
                          label="触发时机"
                          options={[
                            {
                              value: "add",
                              label: "新增",
                            },
                            {
                              value: "update",
                              label: "更新",
                            },
                            {
                              value: "remove",
                              label: "删除",
                            },
                          ]}
                        />
                      </ProFormGroup>
                      <ProFormSelect
                        width="md"
                        name="triggerSceneEvent"
                        label="触发场景事件"
                        options={[
                          {
                            value: "add",
                            label: "新增",
                          },
                          {
                            value: "update",
                            label: "更新",
                          },
                          {
                            value: "remove",
                            label: "删除",
                          },
                        ]}
                      />
                    </ModalForm>,
                  ]}
                ></ProTable>
              </>
            ),
          },
        ],
      }}
    />
  );
};
export default Relationship;
