import { useCallback, useState } from "react";

export default function formModel() {
  const [components, setComponents]: any = useState([]); // 组件列表
  const [mobileComponents, setMobileComponents]: any = useState([]); // 移动端组件列表
  const [selectedComponent, setSelectedComponent]: any = useState(null); // 选中的组件
  const [previewComponents, setPreviewComponents]: any = useState([]); // 预览组件列表
  // 添加组件
  const addComponent = useCallback(
    (component: any) => {
      setComponents([...components, component]);
    },
    [components]
  );
  // 添加移动端组件
  const addMobileComponent = useCallback(
    (component: any) => {
      setMobileComponents([...mobileComponents, component]);
    },
    [mobileComponents]
  );
  // 更新组件
  const updateComponent = useCallback(
    (component: any) => {
      setComponents(
        components.map((item: any) =>
          item.componentId === component.componentId ? component : item
        )
      );
    },
    [components]
  );
  // 更新移动端组件
  const updateMobileComponent = useCallback(
    (component: any) => {
      setMobileComponents(
        mobileComponents.map((item: any) =>
          item.componentId === component.componentId ? component : item
        )
      );
    },
    [mobileComponents]
  );
  // 设置组件列表
  const setComponentsList = useCallback(
    (components: any) => {
      setComponents(components);
    },
    [components]
  );
  // 设置移动端组件列表
  const setMobileComponentsList = useCallback(
    (components: any) => {
      setMobileComponents(components);
    },
    [mobileComponents]
  );
  // 删除组件
  const deleteComponent = useCallback(
    (componentId: string) => {
      setComponents(
        components.filter((item: any) => item?.componentId !== componentId)
      );
    },
    [components]
  );
  // 删除移动端组件
  const deleteMobileComponent = useCallback(
    (componentId: string) => {
      setMobileComponents(
        mobileComponents.filter(
          (item: any) => item?.componentId !== componentId
        )
      );
    },
    [mobileComponents]
  );
  // 设置选中的组件
  const setSelected = useCallback(
    (component: any) => {
      setSelectedComponent(component);
    },
    [selectedComponent]
  );
  // 设置预览组件列表
  const setPreviewComponentsList = useCallback(
    (components: any) => {
      setPreviewComponents(components);
    },
    [previewComponents]
  );
  return {
    components,
    mobileComponents,
    selectedComponent,
    previewComponents,
    addComponent,
    addMobileComponent,
    updateComponent,
    updateMobileComponent,
    setComponentsList,
    setMobileComponentsList,
    deleteComponent,
    deleteMobileComponent,
    setSelected,
    setPreviewComponentsList,
  };
}
