// eventTypes.ts
// 常见 React 事件类型与 mitt 事件名的映射表
export const eventTypeMap = {
  onClick: "click",
  onChange: "change",
  onFocus: "focus",
  onBlur: "blur",
  onDoubleClick: "doubleClick",
  onMouseEnter: "mouseEnter",
  onMouseLeave: "mouseLeave",
  onKeyDown: "keyDown",
  onKeyUp: "keyUp",
  onSelect: "select",
  onConfirm: "confirm",
  onValueChange: "valueChange",
};

// 提取所有 React 事件类型（用于遍历绑定）
export const reactEventTypes = Object.keys(
  eventTypeMap
) as (keyof typeof eventTypeMap)[];
