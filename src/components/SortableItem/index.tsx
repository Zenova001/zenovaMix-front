import { useSortable } from "@dnd-kit/sortable";
import { useModel } from "@umijs/max";
import { Col, Tooltip } from "antd";
import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import MyIcon from "../MyIcon";
import "./index.less";
const SortableItem = (props: any) => {
  const {
    formDesign,
    toggleDragSort,
    getDraggComponent,
    copy = true,
    addField = true,
  } = props;
  const { selectedComponent, addComponent, deleteComponent, setSelected } =
    useModel("form");
  const [hover, setHover] = useState(false);

  const {
    activeIndex,
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
    isOver,
    overIndex,
    over,
  }: any = useSortable({
    id: props.id,
    data: props.component,
  });
  const style = {
    // transform: CSS.Transform.toString(transform),
    transition,
    zIndex: 1,
    border:
      selectedComponent?.componentId === props.id ? "1px solid #165dff" : "",
    opacity: isDragging ? "0.5" : "1",
  };
  useEffect(() => {
    toggleDragSort(isDragging);
    if (isDragging) {
      getDraggComponent(props.component);
    }
  }, [isDragging]);

  return (
    <Col
      span={formDesign === "pc" ? props.span : 24}
      offset={formDesign === "pc" ? props.offset : 0}
      onMouseEnter={(e) => {
        e.stopPropagation();
        setHover(true);
      }}
      onMouseLeave={(e) => {
        e.stopPropagation();
        setHover(false);
      }}
    >
      <div
        ref={setNodeRef}
        style={style}
        {...attributes}
        className={`w-full h-full border relative ${
          hover ? "border-blue-600 border-dashed" : "border-transparent"
        }`}
        onClick={(e) => {
          e.stopPropagation();
          setSelected(props.component);
        }}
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
        {(hover || selectedComponent?.componentId === props.id) && (
          <div className="p-1 flex gap-1 items-center justify-end absolute bottom-0 right-0">
            {/* 追加到字段 */}
            {addField && (
              <Tooltip placement="bottom" title="追加到字段">
                <div
                  className="bg-white shadow-md rounded-full p-1 flex items-center justify-center"
                  onClick={(e) => {
                    e.stopPropagation();
                    props.onAddField(props.component);
                  }}
                >
                  <MyIcon iconName="nova-yidong-youyiru" color="#2db7f5" />
                </div>
              </Tooltip>
            )}
            {/* 复制 */}
            {copy && (
              <Tooltip placement="bottom" title="复制">
                <div
                  className="bg-white shadow-md rounded-full p-1 flex items-center justify-center"
                  onClick={(e) => {
                    e.stopPropagation();
                    addComponent({
                      ...props.component,
                      componentId: uuidv4(),
                    });
                  }}
                >
                  <MyIcon iconName="nova-fuzhi" />
                </div>
              </Tooltip>
            )}
            {/* 点击删除 */}
            <Tooltip placement="bottom" title="删除">
              <div
                className="bg-white shadow-md rounded-full p-1 flex items-center justify-center"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteComponent(props.component.componentId);
                }}
              >
                <MyIcon iconName="nova-shanchu" color="red" />
              </div>
            </Tooltip>
          </div>
        )}
        {isOver &&
          !over?.id?.startsWith("table-form-design-") &&
          !isDragging && (
            <div
              className={`position-active position-active-${
                activeIndex !== -1
                  ? overIndex < activeIndex
                    ? "left"
                    : "right"
                  : "left"
              }`}
            ></div>
          )}
      </div>
    </Col>
  );
};
export default SortableItem;
