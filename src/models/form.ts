import { HistoryManager } from "@/utils/form/historyManager";
import { ShortcutManager } from "@/utils/form/shortcutManager";
import dayjs from "dayjs";
import { JSONPath } from "jsonpath-plus";
import { useCallback, useState } from "react";
export default function formModel() {
  const [components, setComponents]: any = useState([]); // pc组件列表
  const [mobileComponents, setMobileComponents]: any = useState([]); // 移动端组件列表
  const [selectedComponent, setSelectedComponent]: any = useState(null); // 选中的组件
  const [previewComponents, setPreviewComponents]: any = useState([]); // 预览组件列表
  const [synchronize, setSynchronize] = useState<boolean>(false); // 是否同步移动端组件
  const [formDesign, setFormDesign] = useState<any>("pc");
  // PC字段列表
  const [pcFieldList, setPcFieldList] = useState<any>([]);
  // 移动端字段列表
  const [mobileFieldList, setMobileFieldList] = useState<any>([]);
  const [pcHistory, setPcHistory] = useState<any>(
    new HistoryManager<any[]>(50)
  );
  const [mobileHistory, setMobileHistory] = useState<any>(
    new HistoryManager<any[]>(50)
  );
  const shortcutManager = new ShortcutManager();
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);
  // 添加组件
  const addComponent = useCallback(
    (component: any) => {
      if (synchronize) {
        setMobileComponents((prev: any[]) => {
          mobileHistory.saveState({
            type: "add",
            data: [...prev, component],
            time: dayjs().format("YYYY-MM-DD HH:mm:ss"),
          });
          return [...prev, component];
        });
      }
      setComponents((prev: any[]) => {
        pcHistory.saveState({
          type: "add",
          data: [...prev, component],
          time: dayjs().format("YYYY-MM-DD HH:mm:ss"),
        });
        return [...prev, component];
      });
    },
    [components, synchronize]
  );
  // 添加移动端组件
  const addMobileComponent = useCallback(
    (component: any) => {
      if (synchronize) {
        setComponents([...mobileComponents, component]);
      }
      setMobileComponents([...mobileComponents, component]);
    },
    [mobileComponents, synchronize]
  );
  // 更新组件
  const updateComponent = useCallback(
    (component: any) => {
      if (formDesign === "phone") {
        updateMobileComponent(component);
        return;
      }
      // 深拷贝避免修改原状态
      const updatedComponents = JSON.parse(JSON.stringify(components));

      // 3. 查找匹配的对象（返回数组）
      const matchedItems = JSONPath({
        path: `$..[?(@.componentId === "${component.componentId}")]`,
        json: updatedComponents,
        resultType: "all", // 返回完整匹配信息（含路径、值、父节点等）
        ignoreEvalErrors: true,
      });
      matchedItems.forEach((match: any) => {
        if (match.parent && match.parentProperty != null) {
          match.parent[match.parentProperty] = component;
        }
      });
      if (component.componentType !== "custom_detailedTable") {
        setSelectedComponent(component);
      }
      if (synchronize) {
        setMobileComponents(updatedComponents);
      }
      if (formDesign === "pc") {
        pcHistory.saveState({
          type: "update",
          data: updatedComponents,
          time: dayjs().format("YYYY-MM-DD HH:mm:ss"),
        });
      } else {
        mobileHistory.saveState({
          type: "update",
          data: updatedComponents,
          time: dayjs().format("YYYY-MM-DD HH:mm:ss"),
        });
      }
      setComponents(updatedComponents);
    },
    [components, synchronize]
  );
  // 更新移动端组件
  const updateMobileComponent = useCallback(
    (component: any) => {
      // 深拷贝避免修改原状态
      const updatedComponents = JSON.parse(JSON.stringify(mobileComponents));

      // 3. 查找匹配的对象（返回数组）
      const matchedItems = JSONPath({
        path: `$..[?(@.componentId === "${component.componentId}")]`,
        json: updatedComponents,
        resultType: "all", // 返回完整匹配信息（含路径、值、父节点等）
        ignoreEvalErrors: true,
      });
      matchedItems.forEach((match: any) => {
        if (match.parent && match.parentProperty != null) {
          match.parent[match.parentProperty] = component;
        }
      });
      if (component.componentType !== "custom_detailedTable") {
        setSelectedComponent(component);
      }
      if (synchronize) {
        setComponents(updatedComponents);
      }
      setMobileComponents(updatedComponents);
    },
    [mobileComponents, synchronize]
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
      pcHistory.saveState({
        type: "delete",
        data: components.filter(
          (item: any) => item?.componentId !== componentId
        ),
        time: dayjs().format("YYYY-MM-DD HH:mm:ss"),
      });
      setSelectedComponent(null);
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
      mobileHistory.saveState({
        type: "delete",
        data: mobileComponents.filter(
          (item: any) => item?.componentId !== componentId
        ),
        time: dayjs().format("YYYY-MM-DD HH:mm:ss"),
      });
      setSelectedComponent(null);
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
  // 设置是同步组件
  const setSynchronizeComponents = useCallback(
    (val: boolean) => {
      setSynchronize(val);
    },
    [synchronize]
  );

  return {
    components,
    mobileComponents,
    selectedComponent,
    previewComponents,
    synchronize,
    formDesign,
    pcFieldList,
    mobileFieldList,
    canUndo,
    canRedo,
    pcHistory,
    mobileHistory,
    shortcutManager,

    setMobileFieldList,
    setPcFieldList,
    addComponent,
    setComponents,
    addMobileComponent,
    updateComponent,
    updateMobileComponent,
    setComponentsList,
    setMobileComponentsList,
    deleteComponent,
    deleteMobileComponent,
    setSelected,
    setPreviewComponentsList,
    setSynchronizeComponents,
    setFormDesign,
    setCanUndo,
    setCanRedo,
  };
}
