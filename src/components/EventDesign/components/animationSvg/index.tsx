import { BaseEdge, getSmoothStepPath, type EdgeProps } from "@xyflow/react";
import { useMemo } from "react";

export function AnimatedSVGEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style,
}: EdgeProps) {
  // 计算路径并缓存结果
  const [edgePath, labelX, labelY] = useMemo(() => {
    return getSmoothStepPath({
      sourceX,
      sourceY,
      sourcePosition,
      targetX,
      targetY,
      targetPosition,
    });
  }, [sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition]);

  // 合并默认样式与传入样式
  const edgeStyle = {
    stroke: "#00FF00",
    strokeWidth: 2,
    fill: "none",
    strokeDasharray: "5,5",
    ...style,
  };

  return (
    <>
      {/* 基础边（实线背景，可选） */}
      <BaseEdge
        id={id}
        path={edgePath}
        style={{
          ...edgeStyle,
          strokeDasharray: "none",
          stroke: "rgba(0,0,255,0.4)",
        }}
      />
      {/* 动画虚线边 */}
      <path
        id={`${id}-animated`}
        d={edgePath}
        stroke={edgeStyle.stroke}
        strokeWidth={edgeStyle.strokeWidth}
        fill={edgeStyle.fill}
        strokeDasharray={edgeStyle.strokeDasharray}
      >
        {/* 动画定义：沿着路径移动的虚线效果 */}
        <animate
          attributeName="stroke-dashoffset"
          from="10" // 与dasharray总和一致（5+5）
          to="0"
          dur="1.5s"
          repeatCount="indefinite"
        />
      </path>
    </>
  );
}
