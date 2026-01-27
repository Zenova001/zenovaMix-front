import Droppable from "@/components/Droppable";
import DynamicComponent from "@/components/DynamicComponent/design";
import SortableItem from "@/components/SortableItem";
import createFormObj from "@/utils/createFormObj";
import { PageContainer } from "@ant-design/pro-components";
import { DndContext, DragOverlay } from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useModel } from "@umijs/max";
import { Row } from "antd";
import { useEffect, useState } from "react";

const TabContainer = (props: any) => {
  const { component } = props;
  const { updateComponent, deleteComponent, copyComponent } = useModel("form");
  const [sortEvent, setSortEvent] = useState<any>(null);
  const [activeId, setActiveId] = useState<string>("");
  useEffect(() => {
    setActiveId(component.componentSetting?.tabList?.[0]?.key || "");
  }, [component.componentSetting?.tabList]);
  // 拖拽添加元素
  const onDragEnd = (result: any) => {
    const { over } = result;
    if (!over.id.startsWith("tab")) return;
    const type = result.active.data.current.value;
    const item = createFormObj(type);
    const tabChildComponentList =
      component.componentSetting?.tabChildComponentList || [];
    const tabChildComponent = tabChildComponentList.find(
      (item: any) => item?.id === over?.id?.split("_")[1]
    );
    if (tabChildComponent) {
      tabChildComponent.columns.push(item);
    }
  };
  // 拖拽排序
  const onDragSort = (result: any) => {
    if (!result.active.id || !result.over?.id) {
      return;
    }
    const { active, over } = result;

    const array =
      component.componentSetting?.tabChildComponentList?.find(
        (item: any) => item?.id === activeId
      )?.columns || [];
    const activeIndex = array.findIndex(
      (item: any) => item?.componentId === active.id
    );
    const overIndex = array.findIndex(
      (item: any) => item?.componentId === over?.id
    );
    updateComponent({
      ...component,
      componentSetting: {
        ...component.componentSetting,
        tabChildComponentList:
          component.componentSetting.tabChildComponentList?.map((item: any) =>
            item?.id === activeId
              ? {
                  ...item,
                  columns: arrayMove(item.columns, activeIndex, overIndex),
                }
              : item
          ),
      },
    });
  };
  return (
    <PageContainer
      fixedHeader
      header={{
        title: component.componentSetting?.title || "",
      }}
      tabList={
        component.componentSetting?.tabList?.map((tab: any) => ({
          ...tab,
          children: (
            <div className="h-screen overflow-auto">
              <Droppable
                id={`tab_${tab?.key}`} // 唯一标识，关联页签key
                onDragEnd={onDragEnd}
              >
                <DndContext onDragEnd={onDragSort}>
                  <Row gutter={[8, 8]}>
                    <SortableContext
                      items={
                        component.componentSetting?.tabChildComponentList
                          ?.find((child: any) => child?.id === tab?.key)
                          ?.columns.map((item: any) => item?.componentId) || []
                      }
                      strategy={verticalListSortingStrategy}
                    >
                      {component.componentSetting?.tabChildComponentList
                        ?.find((child: any) => child?.id === tab?.key)
                        ?.columns.map((item: any) => (
                          <SortableItem
                            id={item?.componentId}
                            key={item?.componentId}
                            span={item?.componentSetting?.span ?? 12}
                            component={item}
                            formDesign={"pc"}
                            addField={false}
                            copy={true}
                            onDelete={(val: any) => {
                              deleteComponent(val);
                            }}
                            onCopy={(val: any) => {
                              copyComponent(val);
                            }}
                            toggleDragSort={() => {}}
                            getDraggComponent={setSortEvent}
                          >
                            <DynamicComponent
                              type={item?.componentType ?? ""}
                              component={item}
                              value={item?.componentSetting?.value}
                            />
                          </SortableItem>
                        )) || []}
                      <DragOverlay className="cursor-grabbing">
                        {sortEvent ? (
                          <div>
                            <div className="bg-gray-400 text-center p-2">
                              {sortEvent?.componentLabel}
                            </div>
                            <div>
                              <DynamicComponent
                                type={sortEvent?.componentType ?? ""}
                                props={sortEvent}
                                component={sortEvent}
                              />
                            </div>
                          </div>
                        ) : null}
                      </DragOverlay>
                    </SortableContext>
                  </Row>
                </DndContext>
              </Droppable>
            </div>
          ),
        })) || []
      }
      onTabChange={setActiveId}
      tabProps={{
        destroyOnHidden: true,
      }}
    />
  );
};

export default TabContainer;
