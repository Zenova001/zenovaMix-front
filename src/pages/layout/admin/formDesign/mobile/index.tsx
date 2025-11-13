// src/pages/FormDesign/MobileIframeContent.tsx（iframe 页面）
import Droppable from "@/components/Droppable";
import DynamicComponent from "@/components/DynamicComponent/design";
import SortableItem from "@/components/SortableItem";
import { DragOverlay } from "@dnd-kit/core";
import { SortableContext } from "@dnd-kit/sortable";
import { Form as MobileForm } from "antd-mobile";
import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import FormEmpty from "../components/formEmpty";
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
const MobileIframeContent = (props: {
  mobileComponents: ComponentItem[];
  onSort: (val: boolean) => void;
  onUpdate: (val: ComponentItem[]) => void;
  onSaveStateSnapshot: (type: string, components: ComponentItem[]) => void;
}) => {
  const { mobileComponents, onSort, onUpdate, onSaveStateSnapshot } = props;
  const [components, setComponents]: any =
    useState<ComponentItem[]>(mobileComponents); // 接收父页面的组件数据
  const [sortEvent, setSortEvent]: any = useState(null);
  useEffect(() => {
    setComponents(mobileComponents);
  }, [mobileComponents]);
  return (
    <Droppable
      id="form-phone-design"
      className="flex-1 form-phone-design"
      onDragEnd={() => setSortEvent(null)}
    >
      <MobileForm>
        {components.length ? (
          <SortableContext
            items={components.map((item: any) => item.componentId)}
          >
            {components.map((item: any) => (
              <SortableItem
                key={item.componentId}
                id={item.componentId}
                span={item.componentSetting.span ?? 12}
                formDesign="phone" // 标记为移动端，用于 DynamicComponent 样式适配
                offset={item.componentSetting.offset ?? 0}
                component={item}
                getDraggComponent={setSortEvent}
                // 若需在 iframe 内支持复制/删除，可添加对应的回调（需同步父页面）
                onCopyComponent={(val: ComponentItem) => {
                  const copied = {
                    ...val,
                    componentId: uuidv4(),
                  };
                  onSaveStateSnapshot("copy", [...components, copied]);
                  setComponents([...components, copied]);
                  onUpdate([...components, copied]);
                }}
                onDeleteComponent={(id: string) => {
                  const filtered = components.filter(
                    (item: any) => item.componentId !== id
                  );
                  onSaveStateSnapshot("delete", filtered);
                  setComponents(filtered);
                  onUpdate(filtered);
                }}
                toggleDragSort={onSort}
              >
                <DynamicComponent
                  type={item.componentType}
                  component={item}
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
                    component={sortEvent}
                  />
                </div>
              ) : null}
            </DragOverlay>
          </SortableContext>
        ) : (
          <FormEmpty formDesign="phone" />
        )}
      </MobileForm>
    </Droppable>
  );
};

export default MobileIframeContent;
