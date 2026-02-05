import Droppable from "@/components/Droppable";
import DynamicComponent from "@/components/DynamicComponent/design";
import SortableItem from "@/components/SortableItem";
import createFormObj from "@/utils/createFormObj";
import { DndContext, DragOverlay } from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useModel } from "@umijs/max";
import { Col, Row } from "antd";
import { useState } from "react";

/**
 * 栅格容器组件
 * @description 提供基于 Ant Design 24 栅格系统的布局容器
 * 支持拖拽添加组件到各个栅格列中
 */
const GridContainer = (props: any) => {
  const { component } = props;
  const { updateComponent, deleteComponent, copyComponent } = useModel("form");
  const [sortEvent, setSortEvent] = useState<any>(null);
  const [activeColumn, setActiveColumn] = useState<string>("");

  // 获取栅格配置
  const columns = component.extendAttributes?.columns || [
    { id: "col_1", span: 12, offset: 0, components: [] },
    { id: "col_2", span: 12, offset: 0, components: [] },
  ];
  const gutter = component.extendAttributes?.gutter || [16, 16];
  const justify = component.extendAttributes?.justify || "start";
  const align = component.extendAttributes?.align || "top";
  const wrap = component.extendAttributes?.wrap ?? true;
  const bgColor = component.extendAttributes?.bgColor || "transparent";
  const padding = component.extendAttributes?.padding || 0;

  // 拖拽添加元素到栅格列
  const onDragEnd = (result: any, columnId: string) => {
    const { over } = result;
    if (!over?.id?.startsWith("gridCol")) return;

    const type = result.active.data.current.value;
    const item = createFormObj(type);

    const newColumns = columns.map((col: any) => {
      if (col.id === columnId) {
        return {
          ...col,
          components: [...(col.components || []), item],
        };
      }
      return col;
    });

    updateComponent({
      ...component,
      extendAttributes: {
        ...component.extendAttributes,
        columns: newColumns,
      },
    });
  };

  // 拖拽排序栅格列内组件
  const onDragSort = (result: any, columnId: string) => {
    if (!result.active.id || !result.over?.id) return;

    const { active, over } = result;
    const column = columns.find((col: any) => col.id === columnId);
    if (!column) return;

    const colComps = column.components || [];
    const activeIndex = colComps.findIndex((item: any) => item?.componentId === active.id);
    const overIndex = colComps.findIndex((item: any) => item?.componentId === over?.id);

    if (activeIndex === -1 || overIndex === -1) return;

    const newColumns = columns.map((col: any) => {
      if (col.id === columnId) {
        return {
          ...col,
          components: arrayMove(colComps, activeIndex, overIndex),
        };
      }
      return col;
    });

    updateComponent({
      ...component,
      extendAttributes: {
        ...component.extendAttributes,
        columns: newColumns,
      },
    });
  };

  // 删除栅格列内组件
  const handleDeleteColumnComponent = (columnId: string, componentId: string) => {
    const newColumns = columns.map((col: any) => {
      if (col.id === columnId) {
        return {
          ...col,
          components: (col.components || []).filter(
            (item: any) => item.componentId !== componentId
          ),
        };
      }
      return col;
    });

    updateComponent({
      ...component,
      extendAttributes: {
        ...component.extendAttributes,
        columns: newColumns,
      },
    });
  };

  // 复制栅格列内组件
  const handleCopyColumnComponent = (columnId: string, comp: any) => {
    const newComp = { ...comp, componentId: `${comp.componentId}_copy_${Date.now()}` };
    const newColumns = columns.map((col: any) => {
      if (col.id === columnId) {
        return {
          ...col,
          components: [...(col.components || []), newComp],
        };
      }
      return col;
    });

    updateComponent({
      ...component,
      extendAttributes: {
        ...component.extendAttributes,
        columns: newColumns,
      },
    });
  };

  return (
    <div
      className="grid-container-wrapper w-full"
      style={{
        backgroundColor: bgColor,
        padding: `${padding}px`,
      }}
    >
      <Row
        gutter={gutter}
        justify={justify as any}
        align={align as any}
        wrap={wrap}
      >
        {columns.map((column: any, index: number) => {
          const colComps = column.components || [];
          return (
            <Col
              key={column.id}
              span={column.span}
              offset={column.offset}
              style={{
                minHeight: "60px",
                border: activeColumn === column.id ? "2px dashed #1890ff" : "1px dashed #d9d9d9",
                borderRadius: "4px",
                padding: "8px",
                backgroundColor: activeColumn === column.id ? "#e6f7ff" : "transparent",
                transition: "all 0.3s",
              }}
              onClick={() => setActiveColumn(column.id)}
            >
              <div className="text-xs text-gray-400 mb-2">
                列 {index + 1} (span: {column.span})
              </div>
              <Droppable
                id={`gridCol_${column.id}`}
                onDragEnd={(result: any) => onDragEnd(result, column.id)}
              >
                <DndContext onDragEnd={(result: any) => onDragSort(result, column.id)}>
                  <div className="min-h-[40px]">
                    <SortableContext
                      items={colComps.map((item: any) => item?.componentId) || []}
                      strategy={verticalListSortingStrategy}
                    >
                      {colComps.length > 0 ? (
                        colComps.map((item: any) => (
                          <SortableItem
                            id={item?.componentId}
                            key={item?.componentId}
                            span={24}
                            component={item}
                            formDesign="pc"
                            addField={false}
                            copy={true}
                            onDelete={() => handleDeleteColumnComponent(column.id, item.componentId)}
                            onCopy={() => handleCopyColumnComponent(column.id, item)}
                            toggleDragSort={() => {}}
                            getDraggComponent={setSortEvent}
                          >
                            <DynamicComponent
                              type={item?.componentType ?? ""}
                              component={item}
                              value={item?.componentSetting?.value}
                            />
                          </SortableItem>
                        ))
                      ) : (
                        <div className="text-gray-400 text-center py-4 text-sm">
                          拖拽组件到此处
                        </div>
                      )}
                      <DragOverlay className="cursor-grabbing">
                        {sortEvent ? (
                          <div>
                            <div className="bg-gray-400 text-center p-2">
                              {sortEvent?.componentLabel}
                            </div>
                            <DynamicComponent
                              type={sortEvent?.componentType ?? ""}
                              props={sortEvent}
                              component={sortEvent}
                            />
                          </div>
                        ) : null}
                      </DragOverlay>
                    </SortableContext>
                  </div>
                </DndContext>
              </Droppable>
            </Col>
          );
        })}
      </Row>
    </div>
  );
};

export default GridContainer;
