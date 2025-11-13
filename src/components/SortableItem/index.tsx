import { FormDesignContext, FormDesignDispatchContext } from "@/utils/context";
import { useSortable } from "@dnd-kit/sortable";
import { Col, Tooltip } from "antd";
import { useContext, useEffect, useState } from "react";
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
  const [hover, setHover] = useState(false);
  const dispatch: any = useContext(FormDesignDispatchContext);
  const selectComponent: any = useContext(FormDesignContext);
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
      selectComponent?.componentId === props.id ? "1px solid #165dff" : "",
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
          // props.onChangeCofigComponent(props.component);
          dispatch({ type: "change", data: props.component });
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
        {(hover || selectComponent?.componentId === props.id) && (
          <div className="p-1 flex gap-1 items-center justify-end">
            {/* 追加到字段 */}
            {addField && (
              <Tooltip placement="bottom" title="追加到字段">
                <div className="bg-white shadow-md rounded-full p-1 flex items-center justify-center">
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
                    props.onCopyComponent(props.component);
                  }}
                >
                  <MyIcon iconName="nova-fuzhi" />
                </div>
              </Tooltip>
            )}
            {/* <Tooltip placement="bottom" title="复制">
              <div
                className="bg-white shadow-md rounded-full p-1 flex items-center justify-center"
                onClick={(e) => {
                  e.stopPropagation();
                  props.onCopyComponent(props.component);
                }}
              >
                <MyIcon iconName="nova-fuzhi" />
              </div>
            </Tooltip> */}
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
