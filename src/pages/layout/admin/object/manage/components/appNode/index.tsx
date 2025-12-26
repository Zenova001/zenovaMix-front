const AppNode = (props: { data: { label: string; description?: string } }) => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        borderRadius: 8,
        backgroundColor: "rgba(249, 250, 251, 0.95)",
        border: "1px solid #d1d5db",
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Group 标题栏（显示应用名称） */}
      <div
        style={{
          padding: "8px 16px",
          borderBottom: "1px solid #e5e7eb",
          backgroundColor: "rgba(243, 244, 246, 1)",
          borderRadius: "8px 8px 0 0",
        }}
      >
        <div
          style={{
            fontSize: 16,
            fontWeight: 700,
            color: "#111827",
            marginBottom: 2,
          }}
        >
          {props.data.label} {/* 应用名称 */}
        </div>
        <div
          style={{
            fontSize: 12,
            color: "#6b7280",
            lineHeight: 1.4,
          }}
        >
          {props.data.description || "无描述"} {/* 应用描述 */}
        </div>
      </div>
      {/* 子节点容器（留出标题栏空间） */}
      <div className="relative flex-1 overflow-auto p-2"></div>
    </div>
  );
};
export default AppNode;
