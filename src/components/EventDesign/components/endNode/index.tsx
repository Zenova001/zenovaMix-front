import MyIcon from "@/components/MyIcon";
import { Position } from "@xyflow/react";
import { Card } from "antd";
import CustomHandle from "../handle";

const EndNode = (props: { id: string; data: object }) => {
  return (
    <Card
      title={
        <div className="flex items-center gap-2">
          <MyIcon iconName="nova-jieshu" size={20} />
          <span>end</span>
        </div>
      }
      variant="borderless"
      style={{ width: 300 }}
    >
      <p>结束事件节点</p>
      <p className="text-gray-400">通过左侧连接事件节点</p>
      <CustomHandle
        type="target"
        position={Position.Left}
        id={`${props.id}-left`}
        source="left"
      />
    </Card>
  );
};
export default EndNode;
