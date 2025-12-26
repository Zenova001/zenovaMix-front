import { applicationApi } from "@/api/methods/application";
import objectApi from "@/api/methods/object";
import MyIcon from "@/components/MyIcon";
import {
  Background,
  Controls,
  ReactFlow,
  useEdgesState,
  useNodesState,
} from "@xyflow/react";
import { useEffect, useState } from "react";
import AppNode from "./components/appNode";
import ObjectNode from "./components/objectNode";

// 节点尺寸常量
const NODE_WIDTH = 200;
const NODE_HEIGHT = 80;
const NODE_MARGIN = 10; // 节点间距
const GROUP_WIDTH = 700; // 分组节点宽度

// 计算子节点位置（自动换行）
const calculateChildPosition = (index: number, cols: number) => {
  const col = index % cols;
  const row = Math.floor(index / cols);
  return {
    x: NODE_MARGIN + col * (NODE_WIDTH + NODE_MARGIN),
    y: NODE_MARGIN + row * (NODE_HEIGHT + NODE_MARGIN) + 60,
  };
};
const nodeTypes = {
  objectNode: ObjectNode,
  appNode: AppNode,
};
const ObjectManage = () => {
  const [collapsed, setCollapsed] = useState(true);
  const [nodes, setNodes, onNodesChange]: any = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  // 应用列表
  const [appList, setAppList] = useState([]);
  // 对象列表
  const [objectList, setObjectList] = useState([]);
  // 获取应用列表
  const getAppList = async () => {
    const res: any = await applicationApi.getApplicationAllList();
    if (res.code === "200") {
      setAppList(res?.data?.objInfoList ?? []);
      const flowNodes: any = [];
      const cols = Math.floor(
        (GROUP_WIDTH - NODE_MARGIN) / (NODE_WIDTH + NODE_MARGIN)
      );

      // 遍历每个应用，创建 group 节点和子节点
      res.data.objInfoList.forEach((app: any, appIndex: number) => {
        // 1. 创建 Group 节点（父节点）
        const groupNode = {
          id: app.id,
          type: "appNode", // React Flow 内置的 group 类型
          position: {
            x: appIndex * (GROUP_WIDTH + 200), // 分组之间的间距
            y: 0,
          },
          data: {
            label: app.applicationName,
            description: app.applicationDescription,
          },
          style: {
            width: GROUP_WIDTH,
            height:
              60 +
              Math.ceil((app.customObjectList?.length || 0) / cols) *
                (NODE_HEIGHT + NODE_MARGIN) +
              NODE_MARGIN,
          },
          draggable: false, // 禁止拖动分组节点
        };
        flowNodes.push(groupNode);

        // 2. 创建子节点（customObjectList）
        app.customObjectList?.forEach((obj: any, objIndex: number) => {
          const childNode = {
            id: obj.id,
            type: "objectNode", // 自定义节点类型
            position: calculateChildPosition(objIndex, cols),
            data: {
              label: obj.objectName,
              comment: obj.objectComment,
            },
            parentId: app.id, // 关联到父分组节点
            draggable: false, // 允许子节点在分组内拖动
            extent: "parent",
          };
          flowNodes.push(childNode);
        });
      });
      console.log(flowNodes);

      setNodes(flowNodes);
    }
  };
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
  // 初始化加载数据
  useEffect(() => {
    getAppList();
    getObjectList();
  }, []);

  return (
    <div className="w-full h-[calc(100vh-100px)] relative select-none">
      <ReactFlow
        fitView
        nodeTypes={nodeTypes}
        style={{
          backgroundColor: "rgba(235, 235,235, 0.5)",
        }}
        onDragOver={(e) => {
          e.preventDefault();
        }}
        nodes={nodes}
        edges={edges}
        fitViewOptions={{ padding: 0.2 }}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
      >
        <Background />
        <Controls />
        <div
          className={`absolute top-0 right-0 w-2/5 h-full bg-white z-10 transition-all duration-300 ${
            collapsed ? "translate-x-[100%]" : "translate-x-0"
          }`}
        >
          <div className="flex justify-between items-center px-4 py-2 border-b border-solid border-gray-100">
            <div className="font-bold">对象列表</div>
          </div>
          <div className=" overflow-auto p-4 grid grid-cols-5 gap-4">
            {objectList?.length ? (
              objectList.map((obj: any) => (
                <div
                  key={obj.id}
                  className="text-center flex flex-col items-center gap-1 cursor-pointer"
                  draggable
                >
                  <MyIcon iconName="nova-gform" size={30} />
                  <div>{obj.objectName}</div>
                </div>
              ))
            ) : (
              <div className="text-center text-gray-500">暂无应用</div>
            )}
          </div>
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
  );
};

export default ObjectManage;
