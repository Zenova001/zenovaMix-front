import { HistoryManager } from "@/utils/form/historyManager";
import { ShortcutManager } from "@/utils/form/shortcutManager";
import dayjs from "dayjs";
import { JSONPath } from "jsonpath-plus";
import { useCallback, useState } from "react";
import { v4 as uuidv4 } from "uuid";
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
  // 复制组件（支持深层嵌套）
  const copyComponent = useCallback(
    (componentId: string) => {
      // 1. 深拷贝原数据，避免直接修改原数组
      const newComponents = JSON.parse(JSON.stringify(components));

      // 2. 使用 JSONPath 查找所有匹配 componentId 的元素（含完整路径信息）
      const matchedItems = JSONPath({
        path: `$..[?(@.componentId === "${componentId}")]`,
        json: newComponents,
        resultType: "all", // 返回完整匹配信息（路径、值、父节点等）
        ignoreEvalErrors: true,
      });

      // 3. 遍历匹配结果，复制并插入到对应位置
      matchedItems.forEach((match: any) => {
        const { parent, parentProperty, value } = match;
        // 深拷贝原组件，避免引用关联
        const copiedComponent = JSON.parse(JSON.stringify(value));
        // 生成新的唯一componentId（核心：避免和原ID冲突）
        copiedComponent.componentId = uuidv4();
        // 如果有子组件，递归更新子组件的componentId（可选，根据你的业务需求）
        const updateChildComponentId = (node: any) => {
          if (node?.componentId) {
            node.componentId = uuidv4();
          }
          // 遍历所有子节点（假设子节点字段是children，可根据实际调整）
          Object.values(node || {}).forEach((child) => {
            if (typeof child === "object" && child !== null) {
              updateChildComponentId(child);
            }
          });
        };
        updateChildComponentId(copiedComponent);

        // 插入到父节点中（和原组件同层级）
        if (Array.isArray(parent)) {
          // 数组：插入到原组件的下一个位置
          parent.splice(Number(parentProperty) + 1, 0, copiedComponent);
        } else if (typeof parent === "object" && parent !== null) {
          // 对象：新增属性（这种场景较少，通常组件是数组形式）
          parent[`${parentProperty}_copy`] = copiedComponent;
        }
      });

      // 4. 更新状态 + 保存历史
      setComponents(newComponents);
      pcHistory.saveState({
        type: "copy",
        data: newComponents,
        time: dayjs().format("YYYY-MM-DD HH:mm:ss"),
      });
      // 可选：选中复制后的组件
      if (matchedItems.length > 0) {
        const lastCopied = matchedItems[matchedItems.length - 1].value;
        setSelectedComponent(lastCopied);
      }
    },
    [components]
  );
  // 删除组件（支持深层嵌套）
  const deleteComponent = useCallback(
    (componentId: string) => {
      // 1. 深拷贝原数据，避免直接修改原数组
      const newComponents = JSON.parse(JSON.stringify(components));

      // 2. 使用 JSONPath 查找所有匹配 componentId 的元素（含完整路径信息）
      const matchedItems = JSONPath({
        path: `$..[?(@.componentId === "${componentId}")]`,
        json: newComponents,
        resultType: "all", // 返回完整匹配信息（路径、值、父节点等）
        ignoreEvalErrors: true,
      });

      // 3. 遍历匹配结果，删除对应节点
      matchedItems.forEach((match: any) => {
        const { parent, parentProperty } = match;
        // parentProperty 是数组索引/对象属性名，直接删除
        if (Array.isArray(parent)) {
          parent.splice(parentProperty, 1); // 数组删除指定索引元素
        } else if (typeof parent === "object" && parent !== null) {
          delete parent[parentProperty]; // 对象删除指定属性
        }
      });

      // 4. 更新状态 + 保存历史
      setComponents(newComponents);
      pcHistory.saveState({
        type: "delete",
        data: newComponents,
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
    copyComponent,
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
