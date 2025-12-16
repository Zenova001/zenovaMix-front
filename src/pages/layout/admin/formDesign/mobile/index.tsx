// src/pages/FormDesign/MobileIframeContent.tsx（iframe 页面）
import Droppable from "@/components/Droppable";
import DynamicComponent from "@/components/DynamicComponent/design";
import SortableItem from "@/components/SortableItem";
import { DragOverlay } from "@dnd-kit/core";
import { SortableContext } from "@dnd-kit/sortable";
import { useModel } from "@umijs/max";
import { Form as MobileForm } from "antd-mobile";
import { useState } from "react";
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
const MobileIframeContent = (props: { onSort: (val: boolean) => void }) => {
  const { onSort } = props;
  const {
    addMobileComponent,
    updateMobileComponent,
    mobileComponents,
    deleteMobileComponent,
  } = useModel("form");

  const [sortEvent, setSortEvent]: any = useState(null);

  return (
    <Droppable
      id="form-phone-design"
      className="flex-1 form-phone-design"
      onDragEnd={() => setSortEvent(null)}
    >
      <MobileForm>
        {mobileComponents.length ? (
          <SortableContext
            items={mobileComponents.map((item: any) => item.componentId)}
          >
            {mobileComponents.map((item: any) => (
              <SortableItem
                key={item.componentId}
                id={item.componentId}
                span={item.componentSetting.span ?? 12}
                formDesign="phone" // 标记为移动端，用于 DynamicComponent 样式适配
                offset={item.componentSetting.offset ?? 0}
                component={item}
                getDraggComponent={setSortEvent}
                // 若需在 iframe 内支持复制/删除，可添加对应的回调（需同步父页面）
                onCopy={(val: ComponentItem) => {
                  const copied = {
                    ...val,
                    componentId: uuidv4(),
                  };
                  addMobileComponent(copied);
                }}
                onDelete={(id: string) => {
                  const filtered = mobileComponents?.filter(
                    (item: any) => item.componentId !== id
                  );
                  deleteMobileComponent(id);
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
