import { Position } from "@xyflow/react";
import { Card } from "antd";
import Handle from "../handle";
const TaskNode = (props: any) => {
  return (
    <Card title="任务节点" key={props.id}>
      <Handle id={`${props.id}-left`} type="source" position={Position.Left} />
      <Handle
        id={`${props.id}-right`}
        type="target"
        position={Position.Right}
      />
    </Card>
  );
};

export default TaskNode;
