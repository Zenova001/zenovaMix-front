// src/pages/FormDesign/MobileIframeContent.tsx（iframe 页面）
import DynamicComponent from "@/components/DynamicComponent/design";
import SortableItem from "@/components/SortableItem";
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";
import { Form as MobileForm } from "antd-mobile";
import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import "./index.less";
// 与父页面一致的组件类型定义
interface ComponentItem {
  componentId: string;
  componentType: string;
  componentSetting: {
    span?: number;
    offset?: number;
    [key: string]: any;
  };
  [key: string]: any;
}
const MobileIframeContent = () => {
  const [components, setComponents] = useState<ComponentItem[]>([]); // 接收父页面的组件数据
  const [selectComponent, setSelectComponent] = useState<ComponentItem | null>(
    null
  );
  const [dragSort, setDragSort] = useState<boolean>(false);
  const [sortEvent, setSortEvent]: any = useState(null);
  // 1. 拖拽传感器配置（与父页面保持一致，确保拖拽体验统一）
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );
  // 2. 监听父页面发送的消息（同步 components 数据）
  useEffect(() => {
    const handleParentMessage = (event: MessageEvent) => {
      // 安全校验：仅接受父页面域名的消息
      const allowedOrigins = ["http://localhost:8000"]; // 父页面实际域名（生产环境替换）
      if (!allowedOrigins.includes(event.origin)) return;
      // 处理父页面的同步消息
      if (event.data.type === "SYNC_COMPONENTS") {
        console.log(event.data.data);

        // 更新 iframe 内的组件列表
        setComponents(event.data.data);
      }
    };
    // 监听 message 事件
    window.addEventListener("message", handleParentMessage);
    // 向父页面发送“iframe 加载完成”的通知
    window.parent.postMessage(
      { type: "IFRAME_LOADED", data: "iframe 已就绪" },
      "http://localhost:8000" // 父页面域名
    );

    // 组件卸载时移除监听
    return () => window.removeEventListener("message", handleParentMessage);
  }, []);

  // 3. iframe 内组件排序：向父页面同步排序结果
  const handleSortDragEnd = (result: any) => {
    if (!result.active.id || !result.over?.id) return;
    // 调整 iframe 内的组件顺序
    const activeIndex = components.findIndex(
      (item) => item.componentId === result.active.id
    );
    const overIndex = components.findIndex(
      (item) => item.componentId === result.over.id
    );
    const sortedComponents = arrayMove(components, activeIndex, overIndex);
    setComponents(sortedComponents);

    // 向父页面同步排序后的结果
    window.parent.postMessage(
      {
        type: "COMPONENTS_SORTED", // 消息类型：组件排序完成
        data: sortedComponents, // 排序后的组件列表
      },
      "http://localhost:8000" // 父页面域名
    );
  };

  return (
    <div className="flex-1 overflow-x-hidden bg-gray-50 mobile-form-design h-full">
      <DndContext sensors={sensors} onDragEnd={handleSortDragEnd}>
        <MobileForm>
          {components.length ? (
            <SortableContext items={components.map((item) => item.componentId)}>
              {components.map((item) => (
                <SortableItem
                  key={item.componentId}
                  id={item.componentId}
                  span={item.componentSetting.span ?? 12}
                  formDesign="phone" // 标记为移动端，用于 DynamicComponent 样式适配
                  offset={item.componentSetting.offset ?? 0}
                  component={item}
                  getDraggComponent={setSortEvent}
                  onChangeCofigComponent={setSelectComponent}
                  // 若需在 iframe 内支持复制/删除，可添加对应的回调（需同步父页面）
                  onCopyComponent={(val: ComponentItem) => {
                    const copied = {
                      ...val,
                      componentId: uuidv4(),
                    };
                    setComponents([...components, copied]);
                    // 同步父页面
                    window.parent.postMessage(
                      {
                        type: "COMPONENTS_COPY",
                        data: [...components, copied],
                      },
                      "http://localhost:8000"
                    );
                  }}
                  onDeleteComponent={(id: string) => {
                    const filtered = components.filter(
                      (item) => item.componentId !== id
                    );
                    setComponents(filtered);
                    // 同步父页面
                    window.parent.postMessage(
                      {
                        type: "COMPONENTS_DELETED",
                        data: filtered,
                      },
                      "http://localhost:8000"
                    );
                  }}
                  toggleDragSort={() => setDragSort(!dragSort)}
                  activeIndex={selectComponent?.componentId}
                >
                  <DynamicComponent
                    type={item.componentType}
                    props={item}
                    value={item.componentSetting.value}
                    formDesign="phone" // 移动端样式适配
                  />
                </SortableItem>
              ))}
              <DragOverlay className="cursor-grabbing">
                {sortEvent ? (
                  <div className="w-full border cursor-grabbing bg-white shadow-md">
                    <DynamicComponent
                      type={sortEvent?.componentType ?? ""}
                      props={sortEvent}
                    />
                  </div>
                ) : null}
              </DragOverlay>
            </SortableContext>
          ) : (
            <div className="border border-dashed flex justify-center items-center p-10 w-full h-[calc(100vh-90px)]">
              将左侧组件拖入此处（移动端）
            </div>
          )}
        </MobileForm>
      </DndContext>
    </div>
  );
};

export default MobileIframeContent;
