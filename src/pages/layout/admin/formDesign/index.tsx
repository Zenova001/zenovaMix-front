import objectApi from "@/api/methods/object";
import Droppable from "@/components/Droppable";
import DynamicComponent from "@/components/DynamicComponent/design";
import PreviewDynamicComponent from "@/components/DynamicComponent/preview";
import MyIcon from "@/components/MyIcon";
import SortableItem from "@/components/SortableItem";
import createFormObj from "@/utils/createFormObj";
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
import { useLocation, useModel } from "@umijs/max";
import { Col, Layout, message, Modal, Tooltip } from "antd";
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

const FormDesign = () => {
  const {
    pcHistory,
    mobileHistory,
    shortcutManager,
    formDesign,
    canUndo,
    canRedo,
    setFormDesign,
    addComponent,
    addMobileComponent,
    components,
    mobileComponents,
    updateComponent,
    setComponentsList,
    setMobileComponentsList,
    selectedComponent,
    setSelected,
    setCanRedo,
    setCanUndo,
    previewComponents,
    deleteComponent,
    setPreviewComponentsList,
    setSynchronizeComponents,
    synchronize,
  } = useModel("form");
  const {
    fields,
    addField,
    setFields,
    setPcFieldsMapping,
    setMobileFieldsMapping,
  } = useModel("field");
  const [activeComponent, setActiveComponent] = useState(null);
  const [sortEvent, setSortEvent]: any = useState(null);
  const [dragSort, setDragSort] = useState<boolean>(false);
  const [isDrop, setIsDrop] = useState<boolean>(false);
  const { search } = useLocation();
  const formViewId = new URLSearchParams(search).get("formViewId");
  const objectId = new URLSearchParams(search).get("objectId");
  // 初始化字段表单json结构
  const getFormViewJson = useCallback(async () => {
    const res: any = await objectApi.getFormViewDetailById({
      id: formViewId,
    });
    const data: any = await objectApi.getObjectById({
      coId: objectId,
      body: ["CustomTable"],
    });
    if (data.code == "200") {
      setFields(data?.data?.customTable.ctFieldList);
      setComponentsList(res?.data?.objInfo?.pcViewComponentList);
      setMobileComponentsList(res?.data?.objInfo?.mobileViewComponentList);
      setPcFieldsMapping(
        res?.data?.objInfo?.pcViewComponentMappingFieldInfoList
      );
      setMobileFieldsMapping(
        res?.data?.objInfo?.mobileViewComponentMappingFieldInfoList
      );
    }
  }, [formViewId]);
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
    getFormViewJson();
  }, [formViewId]);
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
        addComponent(newItem);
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
          !result.over?.id.startsWith("tab") &&
          result.over?.id
        ) {
          const type = result.active.data.current.value;
          const item = createFormObj(type);
          addComponent(item);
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
        if (
          !dragSort &&
          !result.over?.id.startsWith("table-form-design") &&
          !result.over?.id.startsWith("tab")
        ) {
          const type = result.active.data.current.value;
          const item = createFormObj(type);
          addMobileComponent(item);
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
              <Left dragComponent={activeComponent} />
            </Sider>
            {/* 表单设计区域 */}
            <Content className="p-2 flex flex-col">
              {/* 工具栏 */}
              <div className="flex items-center justify-between mb-2 text-right">
                {/* 撤回和恢复 */}

                <div className="flex items-center justify-between">
                  {mode === "design" && (
                    <>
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
                          <MyIcon
                            iconName="nova-gongdan"
                            size={14}
                            color="gray"
                          />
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
                          <MyIcon
                            iconName="nova-huifu"
                            size={14}
                            color="gray"
                          />
                        </button>
                      </Tooltip>
                    </>
                  )}
                </div>

                {/* 设计和预览 */}
                <div className="flex items-center justify-between">
                  {/* 设计模式 */}
                  <Tooltip title="设计">
                    <button
                      className={`cursor-pointer p-1 flex items-center justify-center border-l border-b border-t ${
                        mode === "design"
                          ? "bg-gray-200 pointer-events-none"
                          : "bg-white"
                      }`}
                      onClick={() => setMode("design")}
                    >
                      <MyIcon iconName="nova-sheji" size={14} color="gray" />
                    </button>
                  </Tooltip>
                  {/* 代码模式 */}
                  <Tooltip title="代码">
                    <button
                      className={`cursor-pointer p-1 flex items-center justify-center border-l border-b border-t ${
                        mode === "code"
                          ? "bg-gray-200 pointer-events-none"
                          : "bg-white"
                      }`}
                    >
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
                      className={`cursor-pointer p-1 flex items-center justify-center border-l border-b border-t ${
                        mode === "preview"
                          ? "bg-gray-200 pointer-events-none"
                          : "bg-white"
                      }`}
                      onClick={() => {
                        setMode("preview");
                        setPreviewComponentsList(components);
                      }}
                    >
                      <MyIcon
                        iconName="nova-icon_yulan"
                        size={14}
                        color="gray"
                      />
                    </button>
                  </Tooltip>
                  {/* 同步PC */}
                  <Tooltip title="同步PC组件">
                    {formDesign === "phone" && (
                      <button
                        className="cursor-pointer p-1 flex items-center justify-center border bg-white"
                        onClick={() => {
                          if (components?.length && !synchronize) {
                            Modal.confirm({
                              title: "确认同步PC端吗？",
                              content:
                                "同步后，PC端表单将显示当前设计的组件,这个过程将不可逆",
                              type: "warning",
                              okText: "确认",
                              okType: "primary",
                              onOk: () => {
                                setSynchronizeComponents(true);
                                setMobileComponentsList(components);
                              },
                            });
                          } else {
                            message.error("请先添加组件");
                          }
                        }}
                      >
                        {synchronize ? (
                          <MyIcon
                            iconName="nova-tongbu"
                            size={14}
                            color="gray"
                          />
                        ) : (
                          <MyIcon
                            iconName="nova-butongbu"
                            size={14}
                            color="gray"
                          />
                        )}
                      </button>
                    )}
                  </Tooltip>
                  {/* 清空 */}
                  <Tooltip title="清空组件">
                    {mode === "design" && (
                      <button
                        className="cursor-pointer p-1 flex items-center justify-center border bg-white"
                        onClick={() => {
                          Modal.confirm({
                            title: "确认清空吗？",
                            content: "清空后，当前设计的组件将被删除",
                            type: "warning",
                            okText: "确认",
                            okType: "primary",
                            onOk: () => {
                              setComponentsList([]);
                              setMobileComponentsList([]);
                            },
                          });
                        }}
                      >
                        <MyIcon
                          iconName="nova-shanchu"
                          size={14}
                          color="gray"
                        />
                      </button>
                    )}
                  </Tooltip>
                </div>
              </div>
              {mode === "design" && (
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
                                    fields.find(
                                      (item: any) =>
                                        item?.componentId === val?.componentId
                                    )
                                  ) {
                                    message.error("该组件已添加字段");
                                    return;
                                  }
                                  addField({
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
                                  });
                                  message.success("添加字段成功");
                                }}
                                onCopy={addComponent}
                                onDelete={deleteComponent}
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
                          <MobileDesign onSort={setDragSort} />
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
                <div className="p-2 flex-1 overflow-auto overflow-x-hidden border-2 border-gray-300">
                  <ProForm
                    submitter={{ render: () => <></> }}
                    grid
                    layout={"horizontal"}
                    rowProps={{ gutter: [8, 8] }}
                    validateTrigger={["onChange", "onBlur"]}
                  >
                    {previewComponents.map((item: any, index: number) => (
                      <Col
                        span={item?.componentSetting?.span ?? 24}
                        key={item?.componentId}
                      >
                        <PreviewDynamicComponent
                          type={item?.componentType ?? ""}
                          props={item}
                          value={item?.componentValue}
                          component={item}
                          onChange={(val: any) => {
                            updateComponent(val);
                          }}
                          name={item?.componentId}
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
            />
          </Sider>
        </Layout>
      </Layout>
    </>
  );
};

export default FormDesign;
