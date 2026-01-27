import MyIcon from "@/components/MyIcon";
import { PlusOutlined } from "@ant-design/icons";
import type { ActionType, ProColumns } from "@ant-design/pro-components";
import {
  DrawerForm,
  ModalForm,
  PageContainer,
  ProForm,
  ProFormDateTimeRangePicker,
  ProFormDependency,
  ProFormDigit,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
  ProTable,
} from "@ant-design/pro-components";
import {
  addEdge,
  Background,
  Controls,
  Edge,
  ReactFlow,
  useEdgesState,
  useNodesState,
} from "@xyflow/react";
import { Button, Collapse, message, Space, Tag } from "antd";
import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "react";
import { v4 as uuidv4 } from "uuid";
import JudgmentNode from "./components/judgmentNode";
import TaskNode from "./components/taskNode";
import WorkflowNode from "./components/workflowNode";
/** 你按实际后端替换这些 API */
async function queryWorkflowList(params: any) {
  // return { data: [], success: true, total: 0 };
  return {
    data: [
      {
        id: 1,
        name: "测试工作流A",
        description: "测试",
        scheduleType: "API",
        cronExpr: "",
        lifecycleStart: undefined,
        lifecycleEnd: undefined,
        maxInstances: 2,
        alarmUsers: ["张三", "李四"],
        creator: "Pei Di",
        createdAt: "2026-01-23 10:00:00",
        updatedAt: "2026-01-23 10:00:00",
        status: "enabled",
      },
    ],
    success: true,
    total: 1,
  };
}

async function createWorkflow(payload: any) {
  console.log("createWorkflow payload:", payload);
  return true;
}

async function validateSchedule(params: {
  scheduleType: string;
  cronExpr?: string;
}) {
  // 你可以在这里调用后端校验 cron/参数
  // API 类型不需要校验 cron
  if (params.scheduleType === "CRON" && !params.cronExpr?.trim()) {
    throw new Error("CRON 表达式不能为空");
  }
  return true;
}
// 节点类型
const NodeType = {
  taskNode: TaskNode,
  judgmentNode: JudgmentNode,
  workflowNode: WorkflowNode,
};
/** 表格数据类型 */
type WorkflowItem = {
  id: number | string;
  name: string;
  description?: string;
  scheduleType: "API" | "CRON";
  cronExpr?: string;
  lifecycleStart?: string;
  lifecycleEnd?: string;
  maxInstances: number;
  alarmUsers?: string[];
  creator?: string;
  createdAt?: string;
  updatedAt?: string;
  status?: "enabled" | "disabled";
};

const WorkflowManage: React.FC = () => {
  const actionRef = useRef<ActionType>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [validating, setValidating] = useState(false);
  const nodesDesignRef = useRef<any>(null);
  const columns: ProColumns<WorkflowItem>[] = useMemo(
    () => [
      {
        title: "工作流名称",
        dataIndex: "name",
        ellipsis: true,
        formItemProps: {
          rules: [{ required: true, message: "请输入工作流名称" }],
        },
      },
      {
        title: "工作流描述",
        dataIndex: "description",
        ellipsis: true,
        hideInSearch: true,
      },
      {
        title: "定时信息",
        dataIndex: "scheduleType",
        valueType: "select",
        valueEnum: {
          API: { text: "API", status: "Default" },
          CRON: { text: "CRON", status: "Processing" },
        },
        render: (_, record) => {
          if (record.scheduleType === "API") return <Tag>API</Tag>;
          return (
            <Space size={6}>
              <Tag color="blue">CRON</Tag>
              <span style={{ color: "rgba(0,0,0,.65)" }}>
                {record.cronExpr || "-"}
              </span>
            </Space>
          );
        },
      },
      {
        title: "生命周期",
        dataIndex: "lifecycle",
        hideInSearch: true,
        render: (_, record) => {
          const start = record.lifecycleStart || "-";
          const end = record.lifecycleEnd || "-";
          return (
            <Space size={6}>
              <span>{start}</span>
              <span style={{ color: "rgba(0,0,0,.35)" }}>-</span>
              <span>{end}</span>
            </Space>
          );
        },
      },
      {
        title: "最大实例数",
        dataIndex: "maxInstances",
        valueType: "digit",
        hideInSearch: true,
      },
      {
        title: "报警配置",
        dataIndex: "alarmUsers",
        hideInSearch: true,
        render: (_, record) =>
          (record.alarmUsers?.length ?? 0) > 0 ? (
            <Space wrap>
              {record.alarmUsers!.map((u) => (
                <Tag key={u}>{u}</Tag>
              ))}
            </Space>
          ) : (
            "-"
          ),
      },
      {
        title: "状态",
        dataIndex: "status",
        valueType: "select",
        valueEnum: {
          enabled: { text: "启用", status: "Success" },
          disabled: { text: "停用", status: "Default" },
        },
      },
      {
        title: "创建人",
        dataIndex: "creator",
        hideInSearch: true,
        width: 120,
      },
      {
        title: "创建时间",
        dataIndex: "createdAt",
        valueType: "dateTime",
        hideInSearch: true,
        width: 180,
      },
      {
        title: "更新时间",
        dataIndex: "updatedAt",
        valueType: "dateTime",
        hideInSearch: true,
        width: 180,
      },
      {
        title: "操作",
        valueType: "option",
        width: 160,
        render: (_, record) => [
          <a
            key="detail"
            onClick={() => {
              message.info(`查看：${record.name}`);
            }}
          >
            查看
          </a>,
          <a
            key="edit"
            onClick={() => {
              message.info(`编辑：${record.name}（此处按需实现）`);
            }}
          >
            编辑
          </a>,
          <a
            key="delete"
            onClick={() => {
              message.info(`删除：${record.name}（此处按需实现）`);
            }}
          >
            删除
          </a>,
        ],
      },
    ],
    []
  );

  // ReactFlow 组件
  const ReactFlowCompoent = forwardRef((props, ref) => {
    const [reactFlowInstance, setReactFlowInstance]: any = useState(null);
    const [nodes, setNodes, onNodesChange]: any = useNodesState([]);
    const [edges, setEdges, onEdgesChange]: any = useEdgesState([]);
    const [collapsed, setCollapsed] = useState(true);
    const [editNode, setEditNode] = useState<any>(null);
    // 拖拽完成事件
    const handeleDragEnd: any = (e: any) => {
      e.preventDefault();
      const type = e.dataTransfer.getData("text/plain");
      const node = {
        id: uuidv4(),
        type: type,
        position: reactFlowInstance?.screenToFlowPosition({
          x: e.clientX,
          y: e.clientY,
        }),
        data: {
          nodeName: "",
          tenantId: "",
          kvParams: "",
          isManualStop: false,
          enable: true,
          skipWhenFailed: false,
        },
      };
      setNodes((nodes: any) => [...nodes, node]);
    };
    // 核心：检测从目标节点到源节点是否存在路径（即是否会形成循环）
    const hasCycle = (
      sourceId: string,
      targetId: string,
      edges: Edge[]
    ): boolean => {
      // 记录已访问的节点，避免重复遍历
      const visited = new Set<string>();
      // 待遍历的节点队列（初始为目标节点）
      const queue = [targetId];

      while (queue.length > 0) {
        const currentNodeId = queue.shift()!;
        // 如果遍历到源节点，说明存在循环
        if (currentNodeId === sourceId) {
          return true;
        }
        // 标记为已访问
        visited.add(currentNodeId);
        // 找到所有以当前节点为源的连线（即当前节点指向的下一级节点）
        const outgoingEdges = edges.filter(
          (edge) => edge.source === currentNodeId
        );
        // 将下一级节点加入队列（未访问过的）
        outgoingEdges.forEach((edge) => {
          if (!visited.has(edge.target)) {
            queue.push(edge.target);
          }
        });
      }
      // 遍历完所有可达节点都没找到源节点，无循环
      return false;
    };
    // 连接事件
    const onConnect: any = useCallback(
      (params: any) => {
        const { source, target } = params;
        // 校验连接是否合法
        if (params.source === params.target) {
          message.error("不能连接到自身");
          return;
        }
        // 检测是否会形成循环
        if (hasCycle(source, target, edges)) {
          message.error("该连线会形成循环，无法创建！");
          return;
        }
        setEdges((edges: any) =>
          addEdge(
            {
              ...params,
              type: "smoothstep",
              animated: true,
            },
            edges
          )
        );
      },
      [nodes, edges, setEdges]
    );
    // 暴露方法
    useImperativeHandle(ref, () => ({
      getNodes: () => nodes,
      getEdges: () => edges,
    }));
    return (
      <ReactFlow
        nodeTypes={NodeType}
        fitView
        onDragOver={(e: any) => {
          e.preventDefault();
        }}
        onInit={setReactFlowInstance}
        style={{
          backgroundColor: "rgba(235, 235,235, 0.5)",
        }}
        fitViewOptions={{ padding: 0.2 }}
        nodes={nodes}
        onConnect={onConnect}
        edges={edges}
        onNodeDoubleClick={(e, node) => {
          console.log("node:", node);
          setEditNode(node);
        }}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onDrop={handeleDragEnd}
      >
        <Background />
        <Controls />
        <div
          className={`absolute top-0 right-0 w-2/5 h-full bg-white z-10 transition-all duration-300 ${
            collapsed ? "translate-x-[100%]" : "translate-x-0"
          }`}
        >
          <div className="flex justify-between items-center px-4 py-2 border-b border-solid border-gray-100">
            <div className="font-bold">
              节点列表
              <span className="text-xs text-gray-400">（双击节点编辑）</span>
            </div>
          </div>
          <Collapse defaultActiveKey={["1"]} ghost items={items} />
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
        {/* 编辑节点 */}
        <ModalForm
          open={editNode !== null}
          modalProps={{
            onCancel: () => setEditNode(null),
            destroyOnHidden: true,
          }}
          initialValues={editNode}
        >
          <ProForm.Group>
            <ProFormText width="md" name="nodeName" label="节点名称" />
            <ProFormText width="md" name="tenantId" label="租户ID" />
          </ProForm.Group>
          <ProFormTextArea name="kvParams" label="键值对参数" />
          <ProFormSwitch name="isManualStop" label="是否手动停止" />
          <ProFormSwitch name="enable" label="是否启用" />
          <ProFormSwitch name="skipWhenFailed" label="是否跳过失败" />
        </ModalForm>
      </ReactFlow>
    );
  });
  // 节点列表折叠项
  const items = useMemo(
    () => [
      {
        key: "1",
        label: "任务节点",
        children: (
          <div
            className="overflow-auto p-4 grid grid-cols-5 gap-4"
            draggable
            onDragStart={(e) =>
              e.dataTransfer.setData("text/plain", "taskNode")
            }
          >
            <div className="flex flex-col items-center justify-center gap-2">
              <MyIcon iconName="nova-renwu" size={24} />
              <p className="text-center">任务节点</p>
            </div>
          </div>
        ),
      },
      {
        key: "2",
        label: "判断节点",
        children: (
          <div
            className="overflow-auto p-4 grid grid-cols-5 gap-4"
            draggable
            onDragStart={(e) =>
              e.dataTransfer.setData("text/plain", "judgmentNode")
            }
          >
            <div className="flex flex-col items-center justify-center gap-2">
              <MyIcon iconName="nova-panduan" size={24} />
              <p className="text-center">判断节点</p>
            </div>
          </div>
        ),
      },
      {
        key: "3",
        label: "子工作流节点",
        children: (
          <div
            className="overflow-auto p-4 grid grid-cols-5 gap-4"
            draggable
            onDragStart={(e) =>
              e.dataTransfer.setData("text/plain", "workflowNode")
            }
          >
            <div className="flex flex-col items-center justify-center gap-2">
              <MyIcon iconName="nova-ziliucheng" size={24} />
              <p className="text-center">子工作流节点</p>
            </div>
          </div>
        ),
      },
    ],
    []
  );
  return (
    <PageContainer>
      <ProTable<WorkflowItem>
        actionRef={actionRef}
        rowKey={(record) => record.id}
        columns={columns}
        search={{ labelWidth: "auto" }}
        pagination={{ pageSize: 10 }}
        // request={async (params) => queryWorkflowList(params)}
        toolBarRender={() => [
          <DrawerForm
            title="新增工作流"
            drawerProps={{ destroyOnHidden: true }}
            layout="horizontal"
            width={"60%"}
            labelCol={{ span: 4 }}
            wrapperCol={{ span: 18 }}
            initialValues={{
              name: "",
              description: "",
              scheduleType: "API",
              cronExpr: "",
              lifecycle: undefined,
              maxInstances: 2,
              alarmUsers: [],
            }}
            trigger={
              <Button key="add" type="primary" icon={<PlusOutlined />}>
                工作流
              </Button>
            }
            onFinish={async (values: any) => {
              const payload = {
                ...values,
                peDAG: JSON.stringify({
                  nodes: nodesDesignRef.current?.getNodes(),
                  edges: nodesDesignRef.current?.getEdges(),
                }),
                workflowNodeInfoList: nodesDesignRef.current?.getNodes(),
              };
              try {
                await createWorkflow(payload);
                message.success("新增成功");
                setCreateOpen(false);
                actionRef.current?.reload();
                return true;
              } catch (e: any) {
                message.error(e?.message || "新增失败");
                return false;
              }
            }}
            submitter={{
              searchConfig: { submitText: "保存", resetText: "取消" },
              resetButtonProps: {
                onClick: () => setCreateOpen(false),
              },
            }}
          >
            <ProFormText
              name="wfName"
              label="工作流名称"
              placeholder="请输入"
              rules={[{ required: true, message: "请输入工作流名称" }]}
            />
            <ProFormTextArea
              name="wfDescription"
              label="工作流描述"
              placeholder="请输入"
              fieldProps={{ autoSize: { minRows: 2, maxRows: 4 } }}
            />
            <ProFormSelect
              name="timeExpressionType"
              label="定时信息"
              options={[
                { label: "API", value: "API" },
                { label: "CRON", value: "CRON" },
              ]}
              rules={[{ required: true, message: "请选择定时类型" }]}
            />
            <ProFormDependency name={["scheduleType"]}>
              {({ scheduleType }) => (
                <ProFormText
                  name="timeExpression"
                  label="CRON 表达式"
                  placeholder="CRON 填写 CRON 表达式，API 无需填写"
                  disabled={scheduleType === "API"}
                  rules={
                    scheduleType === "CRON"
                      ? [{ required: true, message: "CRON 类型必须填写表达式" }]
                      : undefined
                  }
                  addonAfter={
                    <Button
                      type="link"
                      loading={validating}
                      onClick={async () => {
                        try {
                          setValidating(true);
                          // 这里拿到当前表单值
                          // 注意：ModalForm 内部会注入 form 实例，但我们用最简单的方式：让用户先填好再点校验
                          // 由于缺少 formRef，这里用 message 提示：你也可以改成 formRef 获取实时值
                          message.info(
                            "若要实时取值可加 formRef，这里按需替换为后端校验调用。"
                          );
                          // 示例（用当前依赖的值）：
                          await validateSchedule({
                            scheduleType,
                            cronExpr: (
                              document.querySelector(
                                'input[placeholder="CRON 填写 CRON 表达式，API 无需填写"]'
                              ) as HTMLInputElement
                            )?.value,
                          });
                          message.success("校验通过");
                        } catch (e: any) {
                          message.error(e?.message || "校验失败");
                        } finally {
                          setValidating(false);
                        }
                      }}
                    >
                      校验定时参数
                    </Button>
                  }
                />
              )}
            </ProFormDependency>
            <ProFormDateTimeRangePicker
              name="lifecycle"
              label="生命周期"
              placeholder={["开始时间", "结束时间"]}
            />
            <ProFormDigit
              name="maxWfInstanceNum"
              label="最大实例数"
              min={1}
              max={9999}
              fieldProps={{ precision: 0 }}
              rules={[{ required: true, message: "请输入最大实例数" }]}
            />
            <div className="w-full h-[calc(100vh-100px)]">
              <ReactFlowCompoent ref={nodesDesignRef} />
            </div>
          </DrawerForm>,
        ]}
      />
    </PageContainer>
  );
};

export default WorkflowManage;
