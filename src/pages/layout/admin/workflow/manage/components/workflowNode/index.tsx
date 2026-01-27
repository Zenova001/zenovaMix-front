import { Position } from "@xyflow/react";
import Handle from "../handle";

const WorkflowNode = (props: any) => {
  return (
    <div className="border bg-white px-2 shadow-md">
      <div className="border-x w-full min-w-36 min-h-36 h-full flex items-center justify-center">
        <p className=" font-medium">工作流节点</p>
      </div>
      <Handle id={`${props.id}-left`} type="source" position={Position.Left} />
      <Handle
        id={`${props.id}-right`}
        type="target"
        position={Position.Right}
      />
    </div>
  );
};
export default WorkflowNode;
