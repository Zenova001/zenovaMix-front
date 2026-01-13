import { useState } from "react";

export default function ListModel() {
  const [listDesign, setListDesign] = useState("pc");
  // PC列表设计组件
  const [pcListComponents, setPcListComponents] = useState<any[]>([]);
  // 移动端列表设计组件
  const [mobileListComponents, setMobileListComponents] = useState<any[]>([]);
  // 选中的列表组件
  const [selectedListComponent, setSelectedListComponent] = useState<any>(null);
  // 对象信息
  const [objectInfo, setObjectInfo]: any = useState([]);
  // 添加列表组件
  const addListComponent = (component: any) => {
    if (listDesign === "pc") {
      setPcListComponents((prev) => [...prev, component]);
    } else {
      setMobileListComponents((prev) => [...prev, component]);
    }
  };
  // 删除列表组件
  const removeListComponent = (componentId: string) => {
    if (listDesign === "pc") {
      setPcListComponents((prev) =>
        prev.filter((item) => item.componentId !== componentId)
      );
    } else {
      setMobileListComponents((prev) =>
        prev.filter((item) => item.componentId !== componentId)
      );
    }
    setSelectedListComponent(null);
  };
  // 更新列表组件配置
  const updateListComponentConfig = (componentId: string, config: any) => {
    if (listDesign === "pc") {
      setPcListComponents((prev) =>
        prev.map((item) =>
          item.componentId === componentId
            ? {
                ...item,
                componentSetting: { ...item.componentSetting, ...config },
              }
            : item
        )
      );
    } else {
      setMobileListComponents((prev) =>
        prev.map((item) =>
          item.componentId === componentId
            ? {
                ...item,
                componentSetting: { ...item.componentSetting, ...config },
              }
            : item
        )
      );
    }
  };
  // 更新组件权限配置
  const updateListComponentAuthority = (component: any) => {
    if (listDesign === "pc") {
      setPcListComponents((prev) =>
        prev.map((item) =>
          item.componentId === component.componentId ? component : item
        )
      );
    } else {
      setMobileListComponents((prev) =>
        prev.map((item) =>
          item.componentId === component.componentId ? component : item
        )
      );
    }
  };
  return {
    listDesign,
    setListDesign,
    addListComponent,
    pcListComponents,
    objectInfo,
    setObjectInfo,
    setPcListComponents,
    mobileListComponents,
    selectedListComponent,
    setSelectedListComponent,
    setMobileListComponents,
    removeListComponent,
    updateListComponentConfig,
    updateListComponentAuthority,
  };
}
