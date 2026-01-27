import { Position } from "@xyflow/react";
import Handle from "../handle";

// 菱形容器组件
const JudgmentNode = (props: any) => {
  return (
    <div>
      <div
        className="w-36 h-36 bg-white mx-auto my-10 flex items-center justify-center shadow-md"
        style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
      >
        <p className=" font-medium">判断节点</p>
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

export default JudgmentNode;
