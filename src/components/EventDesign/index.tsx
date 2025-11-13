import {
  ModalForm,
  ProForm,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-components";
import {
  addEdge,
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  ReactFlowInstance,
  useEdgesState,
  useNodesState,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Col, message, Row } from "antd";
import { forwardRef, useCallback, useImperativeHandle, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import MyIcon from "../MyIcon";
import { AnimatedSVGEdge } from "./components/animationSvg";
import EndNode from "./components/endNode";
import RequestNode from "./components/requestNode";
import ScriptNode from "./components/scriptNode";
import StartNode from "./components/startNode";
import "./index.less";
const nodeTypes = {
  ScriptNode: ScriptNode,
  RequestNode: RequestNode,
  StartNode: StartNode,
  EndNode: EndNode,
};
const edgeTypes = {
  animatedSvg: AnimatedSVGEdge,
};
const EventDesign = forwardRef((props: any, ref: any) => {
  const { mode } = props;
  const [reactFlowInstance, setReactFlowInstance] = useState<
    ReactFlowInstance | any
  >(null);
  const list = [
    {
      type: "RequestNode",
      icon: "nova-qingqiu",
      label: "请求事件",
    },
    {
      type: "ScriptNode",
      icon: "nova-yunweijiaobenpingtai",
      label: "脚本事件",
    },
    {
      type: "StartNode",
      icon: "nova-kaishi",
      label: "开始事件",
    },
    {
      type: "EndNode",
      icon: "nova-tuichu1",
      label: "结束事件",
    },
  ];
  const initialNodes = [
    {
      id: uuidv4(),
      type: "StartNode",
      position: { x: 0, y: 0 },
      data: { value: 123 },
    },
    {
      id: uuidv4(),
      type: "EndNode",
      position: { x: 1200, y: 0 },
      data: { value: 456 },
    },
  ];
  useImperativeHandle(ref, () => ({
    getNodes: () => {
      return getNodeOrder();
    },
    getEdges: () => {
      return edges;
    },
  }));
  const [nodes, setNodes, onNodesChange]: any = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange]: any = useEdgesState([]);
  const [selectedNode, setSelectedNode] = useState<any>(null);

  const getNodeOrder = () => {
    const sourceToTargetMap: any = {};
    edges.forEach((conn: any) => {
      sourceToTargetMap[conn.source] = conn.target;
    });

    const targetToSourceMap: any = {};
    edges.forEach((conn: any) => {
      targetToSourceMap[conn.target] = conn.source;
    });
    let currentNodeId: any;
    for (const node of nodes) {
      if (node.type === "StartNode") {
        currentNodeId = node.id;
        break;
      }
      if (!targetToSourceMap[node.id]) {
        currentNodeId = node.id;
        break;
      }
    }
    // 4. 按映射关系遍历，生成顺序
    const orderedNodes = [];
    const nodeIdMap = new Map(nodes.map((node: any) => [node.id, node])); // 优化节点查找性能

    while (currentNodeId) {
      const node = nodeIdMap.get(currentNodeId);
      if (node) orderedNodes.push(node);
      // 找到下一个节点的 ID（当前节点作为 source 对应的 target）
      currentNodeId = sourceToTargetMap[currentNodeId];
    }

    return orderedNodes.map((node: any, index: number) => ({
      ...node,
      order: index + 1,
    }));
  };

  const onConnect = useCallback(
    (connection: any) => {
      const { source, target } = connection;

      if (source === target) {
        message.error("不允许连接自身！");
        return;
      }

      const edge = { ...connection, type: "animatedSvg", id: uuidv4() };
      setEdges((eds: any[]) => addEdge(edge, eds));
    },
    [setEdges]
  );
  const onDragEnd = (e: DragEvent | any) => {
    const data = JSON.parse(e.dataTransfer.getData("text/plain"));
    const node = {
      id: uuidv4(),
      type: data.type,
      position: reactFlowInstance?.screenToFlowPosition({
        x: e.clientX,
        y: e.clientY,
      }),
      data: {
        value: 123,
        name: "",
        event: "",
        language: "ts",
        method: "",
        description: "",
      },
    };
    setNodes((nds: any) => [...nds, node]);
  };
  return (
    <>
      <div className="w-60 h-full border-r">
        <Row>
          {list.map((item, index) => (
            <Col span={12} key={index}>
              <div
                draggable={true}
                data-effect="copy"
                onDragStart={(e) => {
                  e.dataTransfer.setData("text/plain", JSON.stringify(item));
                }}
                className="text-center p-2 border-b border-r border-gray-300 cursor-pointer flex flex-col items-center justify-center"
              >
                <MyIcon iconName={item.icon} />
                {item.label}
              </div>
            </Col>
          ))}
        </Row>
      </div>
      <div className="flex-1 droparea">
        <ReactFlow
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDrop={onDragEnd}
          onInit={setReactFlowInstance}
          onDragOver={(e) => {
            e.preventDefault();
          }}
          ref={ref}
          onNodeClick={(e, node) => {
            if (node.type === "StartNode" || node.type === "EndNode") {
              return;
            }
            setSelectedNode(node);
          }}
          nodes={nodes}
          edges={edges}
          fitView
          style={{
            backgroundColor: "rgba(235, 235,235, 0.5)",
          }}
        >
          <Background />
          <Controls />
          <MiniMap />
        </ReactFlow>
        {/* 选中节点详情 */}
        <ModalForm<{
          name: string;
          company: string;
        }>
          title="节点详情"
          open={selectedNode !== null}
          autoFocusFirstInput
          initialValues={selectedNode?.data}
          submitTimeout={2000}
          onOpenChange={(open) => {
            if (!open) {
              setSelectedNode(null);
            }
          }}
          modalProps={{
            destroyOnHidden: true,
          }}
          onFinish={(values) => {
            setNodes((nds: any) =>
              nds.map((node: any) => {
                if (node.id === selectedNode.id) {
                  return { ...node, data: { ...node.data, ...values } };
                }
                return node;
              })
            );
            return Promise.resolve(true);
          }}
        >
          {selectedNode && (
            <>
              <ProForm.Group>
                <ProFormText name="name" label="节点名称" />
                {selectedNode.type === "RequestNode" && (
                  <ProFormSelect
                    name="method"
                    label="请求方式"
                    width={"md"}
                    options={[
                      {
                        label: "GET",
                        value: "GET",
                      },
                      {
                        label: "POST",
                        value: "POST",
                      },
                      {
                        label: "PUT",
                        value: "PUT",
                      },
                      {
                        label: "DELETE",
                        value: "DELETE",
                      },
                      {
                        label: "PURGE",
                        value: "PURGE",
                      },
                    ]}
                  />
                )}
                {selectedNode.type === "ScriptNode" && (
                  <ProFormSelect
                    name="language"
                    label="语言类型"
                    width={"md"}
                    options={[
                      {
                        label: "TypeScript",
                        value: "ts",
                        icon: "nova-ts",
                        disabled: mode === "java",
                      },
                      {
                        label: "Java",
                        value: "java",
                        icon: "nova-java",
                      },
                      {
                        label: "HTML",
                        value: "html",
                        icon: "nova-html",
                        disabled: mode === "java",
                      },
                    ]}
                    fieldProps={{
                      optionRender: (option: any) => (
                        <div className="flex items-center gap-2">
                          <MyIcon iconName={option.data.icon} />
                          <div>{option.label}</div>
                        </div>
                      ),
                      labelRender: (option: any) => (
                        <div className="flex items-center gap-2">
                          <MyIcon iconName={"nova-" + option.value} />
                          <div>{option.label}</div>
                        </div>
                      ),
                    }}
                  />
                )}
              </ProForm.Group>
              <ProForm.Group>
                <ProFormTextArea
                  name="description"
                  label="节点描述"
                  width={"xl"}
                />
              </ProForm.Group>
              <ProForm.Group>
                <ProFormText name="event" label="节点事件" />
              </ProForm.Group>
            </>
          )}
        </ModalForm>
      </div>
    </>
  );
});
export default EventDesign;
