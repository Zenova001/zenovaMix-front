// import { saveSchema } from "@/plugins/form/source/service";
// import {
//   ActionsWidget,
//   MarkupSchemaWidget,
//   PreviewWidget,
//   SchemaEditorWidget,
// } from "@/plugins/form/source/widgets";
// import {
//   ArrayCards,
//   ArrayTable,
//   Card,
//   Cascader,
//   Checkbox,
//   DatePicker,
//   Field,
//   Form,
//   FormCollapse,
//   FormGrid,
//   FormLayout,
//   FormTab,
//   Input,
//   NumberPicker,
//   ObjectContainer,
//   Password,
//   Radio,
//   Rate,
//   Select,
//   Slider,
//   Space,
//   Switch,
//   Text,
//   TimePicker,
//   Transfer,
//   TreeSelect,
//   Upload,
// } from "@/plugins/form/src";
// import {
//   createDesigner,
//   GlobalRegistry,
//   KeyCode,
//   Shortcut,
// } from "@designable/core";
// import {
//   ComponentTreeWidget,
//   CompositePanel,
//   Designer,
//   DesignerToolsWidget,
//   HistoryWidget,
//   OutlineTreeWidget,
//   ResourceWidget,
//   SettingsPanel,
//   StudioPanel,
//   ToolbarPanel,
//   ViewPanel,
//   ViewportPanel,
//   ViewToolsWidget,
//   Workspace,
//   WorkspacePanel,
// } from "@designable/react";
// import {
//   setNpmCDNRegistry,
//   SettingsForm,
// } from "@designable/react-settings-form";
// import "antd/dist/antd.less";
// import { useMemo } from "react";
// setNpmCDNRegistry("//unpkg.com");
// GlobalRegistry.registerDesignerLocales({
//   "zh-CN": {
//     sources: {
//       Inputs: "输入控件",
//       Layouts: "布局组件",
//       Arrays: "自增组件",
//       Displays: "展示组件",
//     },
//   },
//   "en-US": {
//     sources: {
//       Inputs: "Inputs",
//       Layouts: "Layouts",
//       Arrays: "Arrays",
//       Displays: "Displays",
//     },
//   },
// });

// const Design = () => {
//   const engine = useMemo(
//     () =>
//       createDesigner({
//         shortcuts: [
//           new Shortcut({
//             codes: [
//               [KeyCode.Meta, KeyCode.S],
//               [KeyCode.Control, KeyCode.S],
//             ],
//             handler(ctx) {
//               saveSchema(ctx.engine);
//             },
//           }),
//         ],
//         rootComponentName: "Form",
//       }),
//     []
//   );

//   return (
//     <Designer engine={engine}>
//       <StudioPanel
//         logo={<div>Zenova表单设计器</div>}
//         actions={<ActionsWidget />}
//       >
//         <CompositePanel>
//           <CompositePanel.Item title="panels.Component" icon="Component">
//             <ResourceWidget
//               title="sources.Inputs"
//               sources={[
//                 Input,
//                 Password,
//                 NumberPicker,
//                 Rate,
//                 Slider,
//                 Select,
//                 TreeSelect,
//                 Cascader,
//                 Transfer,
//                 Checkbox,
//                 Radio,
//                 DatePicker,
//                 TimePicker,
//                 Upload,
//                 Switch,
//                 ObjectContainer,
//               ]}
//             />
//             <ResourceWidget
//               title="sources.Layouts"
//               sources={[
//                 Card,
//                 FormGrid,
//                 FormTab,
//                 FormLayout,
//                 FormCollapse,
//                 Space,
//               ]}
//             />
//             <ResourceWidget
//               title="sources.Arrays"
//               sources={[ArrayCards, ArrayTable]}
//             />
//             <ResourceWidget title="sources.Displays" sources={[Text]} />
//           </CompositePanel.Item>
//           <CompositePanel.Item title="panels.OutlinedTree" icon="Outline">
//             <OutlineTreeWidget />
//           </CompositePanel.Item>
//           <CompositePanel.Item title="panels.History" icon="History">
//             <HistoryWidget />
//           </CompositePanel.Item>
//         </CompositePanel>
//         <Workspace id="form">
//           <WorkspacePanel>
//             <ToolbarPanel>
//               <DesignerToolsWidget use={["HISTORY", "CURSOR", "SCREEN_TYPE"]} />
//               <ViewToolsWidget
//                 use={["DESIGNABLE", "JSONTREE", "MARKUP", "PREVIEW"]}
//               />
//             </ToolbarPanel>
//             <ViewportPanel style={{ height: "100%" }}>
//               <ViewPanel type="DESIGNABLE">
//                 {() => (
//                   <ComponentTreeWidget
//                     className="p-2"
//                     components={{
//                       Form,
//                       Field,
//                       Input,
//                       Select,
//                       TreeSelect,
//                       Cascader,
//                       Radio,
//                       Checkbox,
//                       Slider,
//                       Rate,
//                       NumberPicker,
//                       Transfer,
//                       Password,
//                       DatePicker,
//                       TimePicker,
//                       Upload,
//                       Switch,
//                       Text,
//                       Card,
//                       ArrayCards,
//                       ArrayTable,
//                       Space,
//                       FormTab,
//                       FormCollapse,
//                       FormGrid,
//                       FormLayout,
//                       ObjectContainer,
//                     }}
//                   />
//                 )}
//               </ViewPanel>
//               <ViewPanel type="JSONTREE" scrollable={false}>
//                 {(tree, onChange) => (
//                   <SchemaEditorWidget tree={tree} onChange={onChange} />
//                 )}
//               </ViewPanel>
//               <ViewPanel type="MARKUP" scrollable={false}>
//                 {(tree) => <MarkupSchemaWidget tree={tree} />}
//               </ViewPanel>
//               <ViewPanel type="PREVIEW">
//                 {(tree) => <PreviewWidget tree={tree} />}
//               </ViewPanel>
//             </ViewportPanel>
//           </WorkspacePanel>
//         </Workspace>
//         <SettingsPanel title="panels.PropertySettings">
//           <SettingsForm uploadAction="https://www.mocky.io/v2/5cc8019d300000980a055e76" />
//         </SettingsPanel>
//       </StudioPanel>
//     </Designer>
//   );
// };

// export default Design;
import Droppable from "@/components/Droppable";
import DynamicComponent from "@/components/DynamicComponent/design";
import MyIcon from "@/components/MyIcon";
import SortableItem from "@/components/SortableItem";
import { FormDesignContext, FormDesignDispatchContext } from "@/utils/context";
import createFormObj from "@/utils/createFormObj";
import { HistoryManager } from "@/utils/form/historyManager";
import { ShortcutManager } from "@/utils/form/shortcutManager";
import { ProForm } from "@ant-design/pro-components";
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  pointerWithin,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";
import { Button, Layout, notification, Space, Tooltip } from "antd";
import dayjs from "dayjs";
import { useEffect, useReducer, useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import Left from "./components/left";
import Right from "./components/right";
import Top from "./components/top";
import "./index.less";
const { Header, Footer, Sider, Content } = Layout;
// 初始化历史管理器（分别管理PC和移动端组件）
const pcHistory = new HistoryManager<any[]>(50);
const mobileHistory = new HistoryManager<any[]>(50);
const shortcutManager = new ShortcutManager();

const FormDesign = () => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeComponent, setActiveComponent] = useState(null);
  const [components, setComponents]: any = useState([]); // 组件列表
  const [mobileComponents, setMobileComponents]: any = useState([]); // 移动端组件列表
  const [isNotification, setIsNotification] = useState<boolean>(false);
  const [sortEvent, setSortEvent]: any = useState(null);
  const iframeRef = useRef<any>(null);
  const [synchronize, setSynchronize] = useState<boolean>(false);

  const [selectComponent, dispatch]: any = useReducer(
    handleChangeComponent,
    null
  );

  const [mode, setMode] = useState<string>("design");
  const [dragSort, setDragSort] = useState<boolean>(false);
  const [formDesign, setFormDesign] = useState<any>("pc");

  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  // 初始化快捷键
  useEffect(() => {
    // 注册撤销快捷键（Ctrl+Z/Cmd+Z）
    shortcutManager.register("ctrl+z", handleUndo);
    // 注册恢复快捷键（Ctrl+Shift+Z/Cmd+Shift+Z）
    shortcutManager.register("ctrl+y", handleRedo);

    // 组件卸载时清理
    return () => {
      shortcutManager.destroy();
    };
  }, [formDesign]);

  useEffect(() => {
    const currentHistory = formDesign === "pc" ? pcHistory : mobileHistory;
    setCanUndo(currentHistory.canUndo());
    setCanRedo(currentHistory.canRedo());
  }, [components, mobileComponents, formDesign]);

  // 撤销操作
  const handleUndo = () => {
    const currentHistory = formDesign === "pc" ? pcHistory : mobileHistory;
    const prevState = currentHistory.undo();
    if (prevState) {
      if (formDesign === "pc") {
        setComponents([...prevState]);
      } else {
        setMobileComponents([...prevState]);
      }
    }
    dispatch({ type: "redo", data: null });
  };

  // 恢复操作
  const handleRedo = () => {
    const currentHistory = formDesign === "pc" ? pcHistory : mobileHistory;
    const nextState = currentHistory.redo();
    if (nextState) {
      if (formDesign === "pc") {
        setComponents(nextState);
      } else {
        setMobileComponents(nextState);
      }
    }
    dispatch({ type: "redo", data: null });
  };
  // 保存状态快照
  const saveStateSnapshot = (type: string, data: any[]) => {
    if (formDesign === "pc") {
      pcHistory.saveState({
        type,
        data,
        time: dayjs().format("YYYY-MM-DD HH:mm:ss"),
      });
    } else {
      mobileHistory.saveState({
        type,
        data,
        time: dayjs().format("YYYY-MM-DD HH:mm:ss"),
      });
    }
  };
  // 拖拽排序开始
  // const dragSortStart = (result: any) => {
  //   const item = result.active.data.current;
  //   setSortEvent(item);
  // };

  // // 拖拽排序结束
  // const dragSortEnd = (result: any) => {
  //   if (!result.active.id || !result.over?.id) {
  //     return;
  //   }
  //   const { active, over } = result;
  //   const activeIndex = components.findIndex(
  //     (item: any) => item?.componentId === active?.id
  //   );
  //   const overIndex = components.findIndex(
  //     (item: any) => item?.componentId === over?.id
  //   );
  //   setComponents((components: any) => {
  //     return arrayMove(components, activeIndex, overIndex);
  //   });
  // };

  // 左侧拖拽开始
  const handleStartDrag = (event: any) => {
    setActiveComponent(event.active.data);
  };

  // 左侧拖拽结束
  const handleEndDrag = (result: any) => {
    if (synchronize) {
      if (!dragSort && !result.over?.id.startsWith("table-form-design")) {
        const type = result.active.data.current.value;
        const newItem = createFormObj(type);
        setActiveId(result.active.id);
        setComponents([...components, newItem]);
        saveStateSnapshot("add", [...components, newItem]);
        return;
      }
      if (!result.active.id || !result.over?.id) {
        return;
      }
      const { active, over } = result;
      const activeIndex = components.findIndex(
        (item: any) => item?.componentId === active?.id
      );
      const overIndex = components.findIndex(
        (item: any) => item?.componentId === over?.id
      );
      setComponents((components: any) => {
        return arrayMove(components, activeIndex, overIndex);
      });
      if (dragSort) {
        saveStateSnapshot(
          "move",
          arrayMove(components, activeIndex, overIndex)
        );
      }
      setSortEvent(null);
    } else {
      if (formDesign === "pc") {
        if (!dragSort && !result.over?.id.startsWith("table-form-design")) {
          const type = result.active.data.current.value;
          const item = createFormObj(type);
          setActiveId(result.active.id);
          setComponents([...components, item]);
          saveStateSnapshot("add", [...components, item]);
        }
        if (!result.active.id || !result.over?.id) {
          return;
        }
        const { active, over } = result;
        const activeIndex = components.findIndex(
          (item: any) => item?.componentId === active?.id
        );
        const overIndex = components.findIndex(
          (item: any) => item?.componentId === over?.id
        );
        setComponents((components: any) => {
          return arrayMove(components, activeIndex, overIndex);
        });
        if (dragSort) {
          saveStateSnapshot(
            "move",
            arrayMove(components, activeIndex, overIndex)
          );
        }
        setSortEvent(null);
      } else {
        if (!dragSort) {
          const type = result.active.data.current.value;
          const item = createFormObj(type);
          setActiveId(result.active.id);
          setMobileComponents([...mobileComponents, item]);
          saveStateSnapshot("add", [...mobileComponents, item]);
        }
        setSortEvent(null);
      }
    }
  };
  // 2. 向 iframe 同步数据（components 变化时自动触发）
  useEffect(() => {
    const syncToIframe = () => {
      if (synchronize) {
        // 确保 iframe 已加载且存在 contentWindow
        if (!iframeRef.current || !iframeRef.current.contentWindow) return;
        // 确认同步，发送消息到 iframe
        iframeRef.current.contentWindow.postMessage(
          {
            type: "SYNC_COMPONENTS", // 消息类型：同步组件数据
            data: components, // 最新的组件列表
            timestamp: Date.now(), // 时间戳（避免重复处理）
          },
          "http://localhost:8000"
        );
      } else {
        if (formDesign === "phone" && mobileComponents.length > 0) {
          iframeRef.current.contentWindow.postMessage(
            {
              type: "SYNC_COMPONENTS", // 消息类型：同步组件数据
              data: mobileComponents, // 最新的组件列表
              timestamp: Date.now(), // 时间戳（避免重复处理）
            },
            "http://localhost:8000"
          );
        }
      }
    };
    syncToIframe();
  }, [components, formDesign, mobileComponents]); // 依赖 components：组件新增/删除/修改时触发

  // 3. 接收 iframe 发送的消息（如组件排序结果）
  useEffect(() => {
    const handleIframeMessage = (event: MessageEvent) => {
      if (synchronize) {
        // 安全校验：仅接受指定 iframe 域名的消息（防止恶意注入）
        const allowedOrigins = ["http://localhost:8000"]; // 生产环境添加实际域名
        if (!allowedOrigins.includes(event.origin)) return;
        // 处理不同类型的消息
        switch (event.data.type) {
          case "COMPONENTS_SORTED": // 消息类型：iframe 内组件排序完成
            // 更新父页面的 components 状态（保持与 iframe 一致）
            setComponents(event.data.data);
            break;
          case "COMPONENTS_COPY": // 消息类型：iframe 内组件复制完成
            // 更新父页面的 components 状态（保持与 iframe 一致）
            setComponents(event.data.data);
            break;
          case "COMPONENTS_DELETED": // 消息类型：iframe 内组件删除完成
            // 更新父页面的 components 状态（保持与 iframe 一致）
            setComponents(event.data.data);
            break;
          case "IFRAME_LOADED": // 消息类型：iframe 加载完成
            iframeRef.current.contentWindow.postMessage(
              { type: "SYNC_COMPONENTS", data: components },
              "http://localhost:8000"
            );
            break;
          default:
            break;
        }
      } else {
        if (formDesign === "phone") {
          // 安全校验：仅接受指定 iframe 域名的消息（防止恶意注入）
          const allowedOrigins = ["http://localhost:8000"]; // 生产环境添加实际域名
          if (!allowedOrigins.includes(event.origin)) return;
          // 处理不同类型的消息
          switch (event.data.type) {
            case "COMPONENTS_SORTED": // 消息类型：iframe 内组件排序完成
              // 更新父页面的 components 状态（保持与 iframe 一致）
              setMobileComponents(event.data.data);
              break;
            case "COMPONENTS_COPY": // 消息类型：iframe 内组件复制完成
              // 更新父页面的 components 状态（保持与 iframe 一致）
              setMobileComponents(event.data.data);
              break;
            case "COMPONENTS_DELETED": // 消息类型：iframe 内组件删除完成
              // 更新父页面的 components 状态（保持与 iframe 一致）
              setMobileComponents(event.data.data);
              break;
            case "IFRAME_LOADED": // 消息类型：iframe 加载完成
              // 主动触发一次同步（确保初始数据不丢失）
              if (iframeRef.current?.contentWindow) {
                if (!isNotification) {
                  return notification.info({
                    message: "提示",
                    description: "是否同步PC端组件信息",
                    placement: "top",
                    closeIcon: false,
                    btn: (
                      <Space>
                        <Button
                          type="primary"
                          onClick={() => {
                            iframeRef.current.contentWindow.postMessage(
                              {
                                type: "SYNC_COMPONENTS",
                                data: components,
                              },
                              "http://localhost:8000"
                            );
                            setSynchronize(true);
                            setIsNotification(true);
                            notification.destroy();
                          }}
                        >
                          确认
                        </Button>
                        <Button
                          onClick={() => {
                            // 取消同步，关闭通知
                            setIsNotification(true);
                            notification.destroy();
                          }}
                        >
                          取消
                        </Button>
                      </Space>
                    ),
                  });
                }
                iframeRef.current.contentWindow.postMessage(
                  { type: "SYNC_COMPONENTS", data: mobileComponents },
                  "http://localhost:8000"
                );
              }
              break;
            default:
              break;
          }
        }
      }
    };
    // 监听 message 事件
    window.addEventListener("message", handleIframeMessage);
    // 组件卸载时移除监听（避免内存泄漏）
    return () => window.removeEventListener("message", handleIframeMessage);
  }, [components, formDesign, mobileComponents]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  return (
    <>
      <Layout className="flex flex-col h-screen overflow-hidden">
        <Top formDesign={formDesign} onChangeFormDesign={setFormDesign} />
        <Layout
          className="flex-1 overflow-hidden"
          style={{ flex: 1, minHeight: "auto" }}
        >
          <DndContext
            onDragEnd={handleEndDrag}
            onDragStart={handleStartDrag}
            sensors={sensors}
            collisionDetection={pointerWithin}
          >
            <Sider width="22%" style={{ background: "#fff" }}>
              <Left
                dragComponent={activeComponent}
                historyManager={
                  formDesign === "phone" ? mobileHistory : pcHistory
                }
                onSelectHistory={(index: number) => {
                  if (formDesign === "phone") {
                    setMobileComponents(mobileHistory.setCurrentIndex(index));
                  } else {
                    setComponents(pcHistory.setCurrentIndex(index));
                  }
                }}
                onRemoveHistory={(index: number) => {
                  if (formDesign === "phone") {
                    mobileHistory.removeCurrentHistory(index);
                  } else {
                    pcHistory.removeCurrentHistory(index);
                  }
                }}
              />
            </Sider>
            {/* 表单设计区域 */}
            <Content className="p-2 flex flex-col">
              {/* 工具栏 */}
              <div className="flex items-center justify-between mb-2 ">
                {/* 撤回和恢复 */}
                <div className="flex items-center justify-between">
                  <Tooltip title="撤回">
                    <button
                      className={` p-1 flex ${
                        canUndo
                          ? "shadow-sm cursor-pointer  bg-white"
                          : "cursor-not-allowed bg-gray-200 pointer-events-none"
                      } items-center justify-center border`}
                      onClick={handleUndo}
                      disabled={!canUndo}
                    >
                      <MyIcon iconName="nova-gongdan" size={14} color="gray" />
                    </button>
                  </Tooltip>
                  <Tooltip title="恢复">
                    <button
                      className={`p-1 flex ${
                        canRedo
                          ? "shadow-sm cursor-pointer bg-white"
                          : "cursor-not-allowed bg-gray-200 pointer-events-none"
                      } items-center justify-center border `}
                      onClick={handleRedo}
                      disabled={!canRedo}
                    >
                      <MyIcon iconName="nova-huifu" size={14} color="gray" />
                    </button>
                  </Tooltip>
                </div>
                {/* 设计和预览 */}
                <div className="flex items-center justify-between">
                  <button className="cursor-pointer p-1 flex items-center justify-center border-l border-b border-t bg-white">
                    <MyIcon iconName="nova-sheji" size={14} color="gray" />
                  </button>
                  <button className="cursor-pointer p-1 flex items-center justify-center border-l border-b border-t bg-white">
                    <MyIcon
                      iconName="nova-yuandaimaxiayoudaima"
                      size={14}
                      color="gray"
                    />
                  </button>
                  <button className="cursor-pointer p-1 flex items-center justify-center border bg-white">
                    <MyIcon iconName="nova-icon_yulan" size={14} color="gray" />
                  </button>
                </div>
              </div>
              <FormDesignContext value={selectComponent}>
                <FormDesignDispatchContext value={dispatch}>
                  <div className="flex-1 overflow-auto">
                    {formDesign === "pc" && (
                      <Droppable id="form-pc-design">
                        {/* PC端表单设计区域 */}
                        {components?.length ? (
                          <ProForm
                            submitter={{ render: () => <></> }}
                            grid
                            layout={"horizontal"}
                            rowProps={{ gutter: [8, 8] }}
                          >
                            <SortableContext
                              id="form-design-sort"
                              items={components.map(
                                (item: any) => item.componentId
                              )}
                            >
                              {components.map((item: any, index: number) => (
                                <SortableItem
                                  key={item?.componentId}
                                  id={item?.componentId}
                                  span={item?.componentSetting?.span ?? 12}
                                  formDesign={formDesign}
                                  offset={item?.componentSetting?.offset ?? 0}
                                  component={item}
                                  index={index}
                                  getDraggComponent={setSortEvent}
                                  toggleDragSort={setDragSort}
                                  onCopyComponent={(val: any) => {
                                    setComponents([
                                      ...components,
                                      {
                                        ...val,
                                        componentId: uuidv4(),
                                      },
                                    ]);
                                    saveStateSnapshot("copy", [
                                      ...components,
                                      {
                                        ...val,
                                        componentId: uuidv4(),
                                      },
                                    ]);
                                  }}
                                  onDeleteComponent={(val: any) => {
                                    setComponents(
                                      components.filter(
                                        (item: any) => item?.componentId !== val
                                      )
                                    );
                                    dispatch({
                                      type: "SELECT_COMPONENT",
                                      data: null,
                                    });
                                    saveStateSnapshot(
                                      "delete",
                                      components.filter(
                                        (item: any) => item?.componentId !== val
                                      )
                                    );
                                  }}
                                  activeIndex={selectComponent?.componentId}
                                >
                                  <DynamicComponent
                                    type={item?.componentType ?? ""}
                                    props={item}
                                    value={item?.componentSetting.value}
                                  />
                                </SortableItem>
                              ))}
                            </SortableContext>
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
                          </ProForm>
                        ) : (
                          <div className="h-full select-none flex justify-center items-center p-10 w-full">
                            将左侧组件拖入此处
                          </div>
                        )}
                      </Droppable>
                    )}
                    {/* 移动端表单设计区域 */}
                    {formDesign === "phone" && (
                      <div className="bg-gray-100 h-full flex items-center justify-center">
                        {/* <!-- 手机外壳容器 --> */}
                        <div className="phone-shell-shadow phone-border bg-gray-900 aspect-[9/16] w-[375px] relative overflow-hidden">
                          {/* <!-- 手机顶部凹槽（听筒区域） --> */}
                          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[120px] h-[16px] bg-black rounded-b-[8px] z-10"></div>

                          {/* <!-- 手机屏幕区域 --> */}
                          <div className="w-full h-full bg-white relative flex flex-col overflow-x-hidden">
                            {/* <!-- 1. 顶部状态栏 --> */}
                            <div className="h-[28px] flex justify-between items-center px-4 text-xs text-black font-medium z-20">
                              <div>9:41</div>
                              <div className="flex items-center space-x-1.5">
                                {/* <!-- 信号强度图标 --> */}
                                <i className="fa fa-signal"></i>
                                {/* <!-- WiFi图标 --> */}
                                <i className="fa fa-wifi"></i>
                                {/* <!-- 电池图标 --> */}
                                <i className="fa fa-battery-three-quarters"></i>
                              </div>
                            </div>

                            {/* <!-- 2. 中间空白内容区 --> */}
                            <Droppable
                              id="form-phone-design"
                              className="flex-1 overflow-hidden form-phone-design"
                            >
                              <iframe
                                ref={iframeRef}
                                src="http://localhost:8000/formdesign/mobile"
                                className="h-full w-full"
                              />
                            </Droppable>
                            {/* <!-- 3. 底部Home键区域 --> */}
                            <div className="h-[60px] flex items-center justify-center z-20 bg-gray-900">
                              <div className="home-key flex items-center justify-center">
                                <i className="fa fa-circle text-white text-xs"></i>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </FormDesignDispatchContext>
              </FormDesignContext>
            </Content>
          </DndContext>
          <Sider
            width="22%"
            style={{ background: "#fff", height: "100%" }}
            className="overflow-hidden"
          >
            <Right
              type={selectComponent?.componentType ?? ""}
              component={selectComponent}
              allComponents={components}
              onChangeComponent={(val: any) => {
                dispatch({ type: "SELECT_COMPONENT", data: val });
                setComponents(
                  components.map((item: any) =>
                    item?.componentId === val?.componentId ? val : item
                  )
                );
                saveStateSnapshot(
                  "update",
                  components.map((item: any) =>
                    item?.componentId === val?.componentId ? val : item
                  )
                );
              }}
            />
          </Sider>
        </Layout>
      </Layout>
    </>
  );
};
const handleChangeComponent = (component: any, action: any) => {
  return action.data;
};
export default FormDesign;
