import Droppable from "@/components/Droppable";
import ApplicationDynamicComponent from "@/components/DynamicComponent/application";
import DynamicComponent from "@/components/DynamicComponent/design";
import MyIcon from "@/components/MyIcon";
import SortableItem from "@/components/SortableItem";
import createFormObj from "@/utils/createFormObj";
import { HistoryManager } from "@/utils/form/historyManager";
import { ShortcutManager } from "@/utils/form/shortcutManager";
import setTitle from "@/utils/title";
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
import { useModel } from "@umijs/max";
import { Col, Layout, message, Tooltip } from "antd";
import dayjs from "dayjs";
import { useCallback, useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import FormEmpty from "./components/formEmpty";
import Left from "./components/left";
import Right from "./components/right";
import Top from "./components/top";
import "./index.less";
import MobileDesign from "./mobile";
const { Sider, Content } = Layout;
// 初始化历史管理器（分别管理PC和移动端组件）
const pcHistory = new HistoryManager<any[]>(50);
const mobileHistory = new HistoryManager<any[]>(50);
const shortcutManager = new ShortcutManager();
const FormDesign = () => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const {
    addComponent,
    addMobileComponent,
    components,
    mobileComponents,
    updateComponent,
    updateMobileComponent,
    setComponentsList,
    setMobileComponentsList,
    selectedComponent,
    setSelected,
    previewComponents,
    setPreviewComponentsList,
  } = useModel("form");
  const [activeComponent, setActiveComponent] = useState(null);

  const [sortEvent, setSortEvent]: any = useState(null);
  const [synchronize, setSynchronize] = useState<boolean>(false);

  // 预览数据列表
  // const [previewComponents, dispatchPreview]: any = useReducer(
  //   handlePreviewComponents,
  //   null
  // );
  // 字段列表
  const [fieldList, setFieldList] = useState<any>([]);
  // const [selectComponent, dispatch]: any = useReducer(
  //   handleChangeComponent,
  //   null
  // );
  const [dragSort, setDragSort] = useState<boolean>(false);
  const [formDesign, setFormDesign] = useState<any>("pc");

  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  const [isDrop, setIsDrop] = useState<boolean>(false);

  // 模式
  const [mode, setMode] = useState<string>("design");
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
    setTitle("表单设计");
  }, []);
  useEffect(() => {
    const currentHistory = formDesign === "pc" ? pcHistory : mobileHistory;
    setCanUndo(currentHistory.canUndo());
    setCanRedo(currentHistory.canRedo());
  }, [components, mobileComponents, formDesign]);

  // 撤销操作
  const handleUndo = useCallback(() => {
    const currentHistory = formDesign === "pc" ? pcHistory : mobileHistory;
    const prevState: any = currentHistory.undo();
    if (prevState && !synchronize) {
      if (formDesign === "pc") {
        setComponentsList([...prevState]);
      } else {
        setMobileComponentsList([...prevState]);
      }
    } else {
      setComponentsList([...prevState]);
      setMobileComponentsList([...prevState]);
    }
  }, [formDesign, synchronize]);

  // 恢复操作
  const handleRedo = useCallback(() => {
    const currentHistory = formDesign === "pc" ? pcHistory : mobileHistory;
    const nextState = currentHistory.redo();
    if (nextState) {
      if (formDesign === "pc") {
        setComponentsList(nextState);
      } else {
        setMobileComponentsList(nextState);
      }
    }
    // dispatch({ type: "redo", data: null });
  }, [formDesign]);
  // 保存状态快照
  const saveStateSnapshot = useCallback(
    (type: string, data: any[]) => {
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
    },
    [formDesign]
  );

  // 左侧拖拽开始
  const handleStartDrag = useCallback((event: any) => {
    setActiveComponent(event.active.data);
  }, []);
  const handleDragOver = useCallback((result: any) => {
    if (result.active.data.current.value === "custom_tableHeader") {
      setIsDrop(true);
    }
  }, []);
  // 左侧拖拽结束
  const handleEndDrag = (result: any) => {
    if (result.active.data.current.value === "custom_tableHeader")
      return setIsDrop(false);
    if (synchronize) {
      if (!dragSort && !result.over?.id.startsWith("table-form-design")) {
        const type = result.active.data.current.value;
        const newItem = createFormObj(type);
        setActiveId(result.active.id);
        addComponent(newItem);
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
      setComponentsList((components: any) => {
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
        if (
          !dragSort &&
          !result.over?.id.startsWith("table-form-design") &&
          result.over?.id
        ) {
          const type = result.active.data.current.value;
          const item = createFormObj(type);
          setActiveId(result.active.id);
          addComponent(item);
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
        setComponentsList((components: any) => {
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
        if (!dragSort && !result.over?.id.startsWith("table-form-design")) {
          const type = result.active.data.current.value;
          const item = createFormObj(type);
          setActiveId(result.active.id);
          addMobileComponent(item);
          saveStateSnapshot("add", [...mobileComponents, item]);
        }
        if (!result.active.id || !result.over?.id) {
          return;
        }
        const { active, over } = result;
        const activeIndex = mobileComponents.findIndex(
          (item: any) => item?.componentId === active?.id
        );
        const overIndex = mobileComponents.findIndex(
          (item: any) => item?.componentId === over?.id
        );
        setMobileComponentsList((mobileComponents: any) => {
          return arrayMove(mobileComponents, activeIndex, overIndex);
        });
        if (dragSort) {
          saveStateSnapshot(
            "move",
            arrayMove(mobileComponents, activeIndex, overIndex)
          );
        }
        setSortEvent(null);
      }
    }
  };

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
  // useEffect(() => {
  //   if (formDesign === "phone") {
  //     dispatchPreview({
  //       type: "phone",
  //       data: mobileComponents,
  //     });
  //   } else {
  //     dispatchPreview({
  //       type: "pc",
  //       data: components,
  //     });
  //   }
  // }, [components, mobileComponents]);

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
            onDragOver={handleDragOver}
          >
            <Sider width="22%" style={{ background: "#fff" }}>
              <Left
                dragComponent={activeComponent}
                historyManager={
                  formDesign === "phone" ? mobileHistory : pcHistory
                }
                onSelectHistory={(index: number) => {
                  if (formDesign === "phone") {
                    setMobileComponentsList(
                      mobileHistory.setCurrentIndex(index)
                    );
                  } else {
                    setComponentsList(pcHistory.setCurrentIndex(index));
                  }
                }}
                onRemoveHistory={(index: number) => {
                  if (formDesign === "phone") {
                    mobileHistory.removeCurrentHistory(index);
                  } else {
                    pcHistory.removeCurrentHistory(index);
                  }
                }}
                onSelectTemplate={(template: any) => {
                  if (formDesign === "phone") {
                    setMobileComponentsList(template);
                  } else {
                    setComponentsList(template);
                  }
                }}
                onAddField={(values: any) => {
                  setFieldList([...fieldList, values]);
                }}
                onUpdateField={(values: any) => {
                  setFieldList(
                    fieldList.map((item: any) =>
                      item.id === values.id ? values : item
                    )
                  );
                }}
                onDeleteField={(values: any) => {
                  setFieldList(
                    fieldList.filter((item: any) => item.id !== values.id)
                  );
                }}
                fieldList={fieldList}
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
                  {/* 设计模式 */}
                  <Tooltip title="设计">
                    <button
                      className="cursor-pointer p-1 flex items-center justify-center border-l border-b border-t bg-white"
                      onClick={() => setMode("design")}
                    >
                      <MyIcon iconName="nova-sheji" size={14} color="gray" />
                    </button>
                  </Tooltip>
                  {/* 代码模式 */}
                  <Tooltip title="代码">
                    <button className="cursor-pointer p-1 flex items-center justify-center border-l border-b border-t bg-white">
                      <MyIcon
                        iconName="nova-yuandaimaxiayoudaima"
                        size={14}
                        color="gray"
                      />
                    </button>
                  </Tooltip>
                  {/* 预览模式 */}
                  <Tooltip title="预览">
                    <button
                      className="cursor-pointer p-1 flex items-center justify-center border bg-white"
                      onClick={() => setMode("preview")}
                    >
                      <MyIcon
                        iconName="nova-icon_yulan"
                        size={14}
                        color="gray"
                      />
                    </button>
                  </Tooltip>
                  {/* 同步PC */}
                  <Tooltip title="同步PC">
                    <button
                      className="cursor-pointer p-1 flex items-center justify-center border bg-white"
                      onClick={() => setSynchronize(!synchronize)}
                    >
                      {synchronize ? (
                        <MyIcon iconName="nova-tongbu" size={14} color="gray" />
                      ) : (
                        <MyIcon
                          iconName="nova-butongbu"
                          size={14}
                          color="gray"
                        />
                      )}
                    </button>
                  </Tooltip>
                </div>
              </div>
              {mode === "design" && (
                // <FormDesignContext value={selectComponent}>
                //   <FormDesignDispatchContext value={dispatch}>
                //     <div className="flex-1 overflow-auto">
                //       {formDesign === "pc" && (
                //         <Droppable id="form-pc-design" noAccepts={isDrop}>
                //           {/* PC端表单设计区域 */}
                //           {components?.length ? (
                //             <ProForm
                //               submitter={{ render: () => <></> }}
                //               grid
                //               layout={"horizontal"}
                //               rowProps={{ gutter: [8, 8] }}
                //             >
                //               <SortableContext
                //                 id="form-design-sort"
                //                 items={components.map(
                //                   (item: any) => item.componentId
                //                 )}
                //               >
                //                 {components.map((item: any, index: number) => (
                //                   <SortableItem
                //                     key={item?.componentId}
                //                     id={item?.componentId}
                //                     span={item?.componentSetting?.span ?? 12}
                //                     formDesign={formDesign}
                //                     offset={item?.componentSetting?.offset ?? 0}
                //                     component={item}
                //                     index={index}
                //                     getDraggComponent={setSortEvent}
                //                     toggleDragSort={setDragSort}
                //                     onAddField={(val: any) => {
                //                       if (
                //                         fieldList.find(
                //                           (item: any) =>
                //                             item?.componentId ===
                //                             val?.componentId
                //                         )
                //                       ) {
                //                         message.error("该组件已添加字段");
                //                         return;
                //                       }
                //                       setFieldList([
                //                         ...fieldList,
                //                         {
                //                           id: uuidv4(),
                //                           fieldShowName: val.componentLabel,
                //                           fieldName: `fd_${uuidv4().replace(
                //                             /-/g,
                //                             ""
                //                           )}`,
                //                           fieldType: "varchar",
                //                           componentId: val?.componentId,
                //                           value: "",
                //                           fieldMaxLength: 255,
                //                         },
                //                       ]);
                //                       message.success("添加字段成功");
                //                     }}
                //                     activeIndex={selectComponent?.componentId}
                //                   >
                //                     <DynamicComponent
                //                       type={item?.componentType ?? ""}
                //                       component={item}
                //                       value={item?.componentValue}
                //                       onChange={(val: any) => {
                //                         updateComponent(val);
                //                         saveStateSnapshot(
                //                           "change",
                //                           components.map((item: any) =>
                //                             item?.componentId ===
                //                             val?.componentId
                //                               ? {
                //                                   ...item,
                //                                   componentValue:
                //                                     val?.componentValue,
                //                                 }
                //                               : item
                //                           )
                //                         );
                //                       }}
                //                     />
                //                   </SortableItem>
                //                 ))}
                //               </SortableContext>
                //               <DragOverlay className="cursor-grabbing">
                //                 {sortEvent ? (
                //                   <div className="w-full border cursor-grabbing bg-white shadow-md">
                //                     <DynamicComponent
                //                       type={sortEvent?.componentType ?? ""}
                //                       component={sortEvent}
                //                     />
                //                   </div>
                //                 ) : null}
                //               </DragOverlay>
                //             </ProForm>
                //           ) : (
                //             <FormEmpty />
                //           )}
                //         </Droppable>
                //       )}
                //       {/* 移动端表单设计区域 */}
                //       {formDesign === "phone" && (
                //         <div className="bg-gray-100 h-full flex items-center justify-center">
                //           {/* <!-- 手机外壳容器 --> */}
                //           <div className="phone-shell-shadow phone-border bg-gray-900 aspect-[9/16] w-[345px] relative overflow-hidden">
                //             {/* <!-- 手机顶部凹槽（听筒区域） --> */}
                //             <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[120px] h-[16px] bg-black rounded-b-[8px] z-10"></div>

                //             {/* <!-- 手机屏幕区域 --> */}
                //             <div className="w-full h-full bg-white relative flex flex-col overflow-x-hidden">
                //               {/* <!-- 1. 顶部状态栏 --> */}
                //               <div className="h-[28px] flex justify-between items-center px-4 text-xs text-black font-medium z-20">
                //                 <div>9:41</div>
                //                 <div className="flex items-center space-x-1.5">
                //                   {/* <!-- 信号强度图标 --> */}
                //                   <i className="fa fa-signal"></i>
                //                   {/* <!-- WiFi图标 --> */}
                //                   <i className="fa fa-wifi"></i>
                //                   {/* <!-- 电池图标 --> */}
                //                   <i className="fa fa-battery-three-quarters"></i>
                //                 </div>
                //               </div>

                //               {/* <!-- 2. 中间空白内容区 --> */}
                //               <MobileDesign
                //                 mobileComponents={
                //                   synchronize ? components : mobileComponents
                //                 }
                //                 onSort={setDragSort}
                //                 onUpdate={(val: any) => {
                //                   synchronize
                //                     ? setComponentsList(val)
                //                     : setMobileComponentsList(val);
                //                 }}
                //                 onSaveStateSnapshot={saveStateSnapshot}
                //               />
                //               {/* <!-- 3. 底部Home键区域 --> */}
                //               <div className="h-[60px] flex items-center justify-center z-20 bg-gray-900">
                //                 <div className="home-key flex items-center justify-center">
                //                   <i className="fa fa-circle text-white text-xs"></i>
                //                 </div>
                //               </div>
                //             </div>
                //           </div>
                //         </div>
                //       )}
                //     </div>
                //   </FormDesignDispatchContext>
                // </FormDesignContext>
                <div className="flex-1 overflow-auto">
                  {formDesign === "pc" && (
                    <Droppable id="form-pc-design" noAccepts={isDrop}>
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
                                onAddField={(val: any) => {
                                  if (
                                    fieldList.find(
                                      (item: any) =>
                                        item?.componentId === val?.componentId
                                    )
                                  ) {
                                    message.error("该组件已添加字段");
                                    return;
                                  }
                                  setFieldList([
                                    ...fieldList,
                                    {
                                      id: uuidv4(),
                                      fieldShowName: val.componentLabel,
                                      fieldName: `fd_${uuidv4().replace(
                                        /-/g,
                                        ""
                                      )}`,
                                      fieldType: "varchar",
                                      componentId: val?.componentId,
                                      value: "",
                                      fieldMaxLength: 255,
                                    },
                                  ]);
                                  message.success("添加字段成功");
                                }}
                                activeIndex={selectedComponent?.componentId}
                              >
                                <DynamicComponent
                                  type={item?.componentType ?? ""}
                                  component={item}
                                  value={item?.componentValue}
                                  onChange={(val: any) => {
                                    updateComponent(val);
                                    saveStateSnapshot(
                                      "change",
                                      components.map((item: any) =>
                                        item?.componentId === val?.componentId
                                          ? {
                                              ...item,
                                              componentValue:
                                                val?.componentValue,
                                            }
                                          : item
                                      )
                                    );
                                  }}
                                />
                              </SortableItem>
                            ))}
                          </SortableContext>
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
                        </ProForm>
                      ) : (
                        <FormEmpty />
                      )}
                    </Droppable>
                  )}
                  {/* 移动端表单设计区域 */}
                  {formDesign === "phone" && (
                    <div className="bg-gray-100 h-full flex items-center justify-center">
                      {/* <!-- 手机外壳容器 --> */}
                      <div className="phone-shell-shadow phone-border bg-gray-900 aspect-[9/16] w-[345px] relative overflow-hidden">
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
                          <MobileDesign
                            mobileComponents={
                              synchronize ? components : mobileComponents
                            }
                            onSort={setDragSort}
                            onUpdate={(val: any) => {
                              synchronize
                                ? setComponentsList(val)
                                : setMobileComponentsList(val);
                            }}
                            onSaveStateSnapshot={saveStateSnapshot}
                          />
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
              )}
              {mode === "preview" && (
                // <FormViewContext value={previewComponents}>
                //   <FormViewDispatchContext value={dispatchPreview}>
                //     <div className="flex-1 overflow-auto overflow-x-hidden">
                //       <ProForm
                //         submitter={{ render: () => <></> }}
                //         grid
                //         layout={"horizontal"}
                //         rowProps={{ gutter: [8, 8] }}
                //       >
                //         {previewComponents.map((item: any, index: number) => (
                //           <Col span={item?.componentSetting?.span ?? 24}>
                //             <ApplicationDynamicComponent
                //               type={item?.componentType ?? ""}
                //               props={item}
                //               value={item?.componentValue}
                //               component={item}
                //               onChange={(val: any) => {
                //                 updateComponent(val);
                //               }}
                //             />
                //           </Col>
                //         ))}
                //       </ProForm>
                //     </div>
                //   </FormViewDispatchContext>
                // </FormViewContext>
                <div className="flex-1 overflow-auto overflow-x-hidden">
                  <ProForm
                    submitter={{ render: () => <></> }}
                    grid
                    layout={"horizontal"}
                    rowProps={{ gutter: [8, 8] }}
                  >
                    {previewComponents.map((item: any, index: number) => (
                      <Col span={item?.componentSetting?.span ?? 24}>
                        <ApplicationDynamicComponent
                          type={item?.componentType ?? ""}
                          props={item}
                          value={item?.componentValue}
                          component={item}
                          onChange={(val: any) => {
                            updateComponent(val);
                          }}
                        />
                      </Col>
                    ))}
                  </ProForm>
                </div>
              )}
            </Content>
          </DndContext>
          <Sider
            width="22%"
            style={{ background: "#fff", height: "100%" }}
            className="overflow-hidden"
          >
            <Right
              type={selectedComponent?.componentType ?? ""}
              component={selectedComponent}
              allComponents={components}
              onChangeComponent={(val: any) => {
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
// const handleChangeComponent = (component: any, action: any) => {
//   return action.data;
// };
// const handlePreviewComponents = (components: any, action: any) => {
//   return action.data;
// };
export default FormDesign;
