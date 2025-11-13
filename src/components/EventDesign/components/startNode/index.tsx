import MyIcon from "@/components/MyIcon";
import { Position } from "@xyflow/react";
import { Card } from "antd";
import CustomHandle from "../handle";

const StartNode = (props: { id: string; data: object }) => {
  return (
    <Card
      title={
        <div className="flex items-center gap-2">
          <MyIcon iconName="nova-kaishijiedian" size={20} />
          <span>start</span>
        </div>
      }
      variant="borderless"
      style={{ width: 300 }}
    >
      <p>开始事件节点</p>
      <p className="text-gray-400">通过右侧连接事件节点</p>
      <CustomHandle
        type="source"
        position={Position.Right}
        id={`${props.id}-right`}
        source="right"
      />
    </Card>
  );
};
export default StartNode;
