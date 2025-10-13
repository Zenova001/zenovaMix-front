import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Col, Tooltip } from "antd";
import { useState } from "react";
import MyIcon from "../MyIcon";

const SortableItem = (props: any) => {
  const { formDesign } = props;
  const [hover, setHover] = useState(false);
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: props.id,
    data: props.component,
  });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: 1,
    border: props.activeIndex === props.id ? "1px solid #165dff" : "",
    opacity: isDragging ? "0.5" : "1",
  };
  return (
    <Col
      span={formDesign === "pc" ? props.span : 24}
      offset={formDesign === "pc" ? props.offset : 0}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div
        ref={setNodeRef}
        style={style}
        {...attributes}
        className={`w-full border relative ${
          hover ? "border-blue-600 border-dashed" : "border-transparent"
        }`}
        onClick={() => props.onChangeCofigComponent(props.component)}
      >
        {props.children}
        {hover && (
          <div
            className="bg-blue-500 top-0 right-0 p-1 z-10 cursor-grab flex absolute items-center justify-center"
            {...listeners}
          >
            <MyIcon iconName="nova-move" color="white" />
          </div>
        )}
        {(hover || props.activeIndex === props.id) && (
          <div className="bottom-[-1px] right-0 p-1 flex gap-1 absolute items-center justify-center">
            {/* 追加到字段 */}
            <Tooltip placement="bottom" title="追加到字段">
              <div className="bg-white shadow-md rounded-full p-1 flex items-center justify-center">
                <MyIcon iconName="nova-yidong-youyiru" color="#2db7f5" />
              </div>
            </Tooltip>
            {/* 复制 */}
            <Tooltip placement="bottom" title="复制">
              <div
                className="bg-white shadow-md rounded-full p-1 flex items-center justify-center"
                onClick={(e) => {
                  e.stopPropagation();
                  props.onCopyComponent(props.component);
                }}
              >
                <MyIcon iconName="nova-fuzhi" />
              </div>
            </Tooltip>
            {/* 点击删除 */}
            <Tooltip placement="bottom" title="删除">
              <div
                className="bg-white shadow-md rounded-full p-1 flex items-center justify-center"
                onClick={(e) => {
                  e.stopPropagation();
                  props.onDeleteComponent(props.component.componentId);
                }}
              >
                <MyIcon iconName="nova-shanchu" color="red" />
              </div>
            </Tooltip>
          </div>
        )}
      </div>
    </Col>
  );
};
export default SortableItem;
