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
import { useState, useMemo } from "react";

/**
 * 表格容器组件
 * @description 提供表格布局的容器，支持拖拽添加组件到单元格
 */
const TableContainer = (props: any) => {
  const { component } = props;
  const { updateComponent, deleteComponent, copyComponent } = useModel("form");
  const [sortEvent, setSortEvent] = useState<any>(null);
  const [activeCell, setActiveCell] = useState<string>("");

  // 获取表格配置
  const rows = component.extendAttributes?.rows || 2;
  const cols = component.extendAttributes?.cols || 2;
  const cellComponents = component.extendAttributes?.cellComponents || {};
  const mergedCells = component.extendAttributes?.mergedCells || [];
  const showBorder = component.extendAttributes?.showBorder ?? true;
  const borderStyle = component.extendAttributes?.borderStyle || "solid";
  const borderColor = component.extendAttributes?.borderColor || "#e8e8e8";
  const borderWidth = component.extendAttributes?.borderWidth || 1;
  const headerConfig = component.extendAttributes?.headerConfig || { show: false };

  // 检查单元格是否被合并
  const isCellMerged = (rowIndex: number, colIndex: number) => {
    for (const merge of mergedCells) {
      if (
        rowIndex >= merge.startRow &&
        rowIndex < merge.startRow + merge.rowSpan &&
        colIndex >= merge.startCol &&
        colIndex < merge.startCol + merge.colSpan
      ) {
        // 如果是合并区域的起始单元格，返回 false
        if (rowIndex === merge.startRow && colIndex === merge.startCol) {
          return { merged: false, rowSpan: merge.rowSpan, colSpan: merge.colSpan };
        }
        // 否则该单元格被隐藏
        return { merged: true, hidden: true };
      }
    }
    return { merged: false, rowSpan: 1, colSpan: 1 };
  };

  // 获取单元格 ID
  const getCellId = (rowIndex: number, colIndex: number) => `cell_${rowIndex}_${colIndex}`;

  // 拖拽添加元素到单元格
  const onDragEnd = (result: any, cellId: string) => {
    const { over } = result;
    if (!over?.id?.startsWith("tableCell")) return;

    const type = result.active.data.current.value;
    const item = createFormObj(type);

    const newCellComponents = { ...cellComponents };
    if (!newCellComponents[cellId]) {
      newCellComponents[cellId] = [];
    }
    newCellComponents[cellId].push(item);

    updateComponent({
      ...component,
      extendAttributes: {
        ...component.extendAttributes,
        cellComponents: newCellComponents,
      },
    });
  };

  // 拖拽排序单元格内组件
  const onDragSort = (result: any, cellId: string) => {
    if (!result.active.id || !result.over?.id) return;

    const { active, over } = result;
    const cellComps = cellComponents[cellId] || [];
    const activeIndex = cellComps.findIndex((item: any) => item?.componentId === active.id);
    const overIndex = cellComps.findIndex((item: any) => item?.componentId === over?.id);

    if (activeIndex === -1 || overIndex === -1) return;

    const newCellComponents = { ...cellComponents };
    newCellComponents[cellId] = arrayMove(cellComps, activeIndex, overIndex);

    updateComponent({
      ...component,
      extendAttributes: {
        ...component.extendAttributes,
        cellComponents: newCellComponents,
      },
    });
  };

  // 删除单元格内组件
  const handleDeleteCellComponent = (cellId: string, componentId: string) => {
    const newCellComponents = { ...cellComponents };
    newCellComponents[cellId] = (newCellComponents[cellId] || []).filter(
      (item: any) => item.componentId !== componentId
    );
    updateComponent({
      ...component,
      extendAttributes: {
        ...component.extendAttributes,
        cellComponents: newCellComponents,
      },
    });
  };

  // 复制单元格内组件
  const handleCopyCellComponent = (cellId: string, comp: any) => {
    const newCellComponents = { ...cellComponents };
    const newComp = { ...comp, componentId: `${comp.componentId}_copy_${Date.now()}` };
    newCellComponents[cellId] = [...(newCellComponents[cellId] || []), newComp];
    updateComponent({
      ...component,
      extendAttributes: {
        ...component.extendAttributes,
        cellComponents: newCellComponents,
      },
    });
  };

  // 渲染表格
  const renderTable = useMemo(() => {
    const tableRows = [];

    // 渲染表头
    if (headerConfig.show && headerConfig.labels?.length > 0) {
      tableRows.push(
        <tr key="header" style={{ backgroundColor: headerConfig.bgColor || "#fafafa" }}>
          {headerConfig.labels.map((label: string, index: number) => (
            <th
              key={`header_${index}`}
              style={{
                border: showBorder ? `${borderWidth}px ${borderStyle} ${borderColor}` : "none",
                padding: "8px 12px",
                fontWeight: 600,
              }}
            >
              {label}
            </th>
          ))}
        </tr>
      );
    }

    // 渲染数据行
    for (let rowIndex = 0; rowIndex < rows; rowIndex++) {
      const tableCells = [];
      for (let colIndex = 0; colIndex < cols; colIndex++) {
        const cellId = getCellId(rowIndex, colIndex);
        const mergeInfo = isCellMerged(rowIndex, colIndex);

        // 如果单元格被隐藏（被合并），跳过
        if (mergeInfo.hidden) continue;

        const cellComps = cellComponents[cellId] || [];

        tableCells.push(
          <td
            key={cellId}
            rowSpan={mergeInfo.rowSpan}
            colSpan={mergeInfo.colSpan}
            style={{
              border: showBorder ? `${borderWidth}px ${borderStyle} ${borderColor}` : "none",
              padding: "8px",
              verticalAlign: "top",
              minHeight: "60px",
              minWidth: "100px",
              backgroundColor: activeCell === cellId ? "#e6f7ff" : "transparent",
            }}
            onClick={() => setActiveCell(cellId)}
          >
            <Droppable
              id={`tableCell_${cellId}`}
              onDragEnd={(result: any) => onDragEnd(result, cellId)}
            >
              <DndContext onDragEnd={(result: any) => onDragSort(result, cellId)}>
                <div className="min-h-[40px]">
                  <SortableContext
                    items={cellComps.map((item: any) => item?.componentId) || []}
                    strategy={verticalListSortingStrategy}
                  >
                    {cellComps.length > 0 ? (
                      cellComps.map((item: any) => (
                        <SortableItem
                          id={item?.componentId}
                          key={item?.componentId}
                          span={24}
                          component={item}
                          formDesign="pc"
                          addField={false}
                          copy={true}
                          onDelete={() => handleDeleteCellComponent(cellId, item.componentId)}
                          onCopy={() => handleCopyCellComponent(cellId, item)}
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
                      <div className="text-gray-400 text-center py-2 text-sm">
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
          </td>
        );
      }
      tableRows.push(<tr key={`row_${rowIndex}`}>{tableCells}</tr>);
    }

    return tableRows;
  }, [rows, cols, cellComponents, mergedCells, showBorder, borderStyle, borderColor, borderWidth, headerConfig, activeCell]);

  return (
    <div className="table-container-wrapper w-full overflow-auto">
      <table
        className="w-full"
        style={{
          borderCollapse: "collapse",
          tableLayout: "fixed",
        }}
      >
        <tbody>{renderTable}</tbody>
      </table>
    </div>
  );
};

export default TableContainer;
