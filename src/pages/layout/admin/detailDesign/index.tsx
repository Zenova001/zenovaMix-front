import objectApi from "@/api/methods/object";
import ListDynamicComponent from "@/components/DynamicComponent/list";
import MyIcon from "@/components/MyIcon";
import createDetailObj from "@/plugins/detail/utils/createObj";
import setTitle from "@/utils/title";
import { useLocation, useModel } from "@umijs/max";
import { Col, Layout, message, Modal, Row, Tooltip } from "antd";
import { useCallback, useEffect, useRef, useState } from "react";
import Sortable from "sortablejs";
import Left from "./components/left";
import Right from "./components/right";
import Top from "./components/top";
import "./index.less";
const { Sider, Content } = Layout;
const DetailDesign = () => {
  const {
    pcHistory,
    mobileHistory,
    shortcutManager,
    formDesign,
    canUndo,
    canRedo,
    components,
    mobileComponents,
    setComponentsList,
    setMobileComponentsList,
    setCanRedo,
    setCanUndo,
    setPreviewComponentsList,
    setSynchronizeComponents,
    synchronize,
  } = useModel("form");
  const {
    pcListComponents,
    setPcListComponents,
    mobileListComponents,
    setMobileListComponents,
    listDesign,
    addListComponent,
    setObjectInfo,
  } = useModel("list");
  const { setFields } = useModel("field");
  const [isDrop, setIsDrop] = useState<boolean>(false);
  const [overTarget, setOverTarget] = useState<any>(null);
  const { search } = useLocation();
  const listViewId = new URLSearchParams(search).get("listViewId");
  const objectId = new URLSearchParams(search).get("objectId");

  const sortableContainerRef = useRef<HTMLDivElement>(null);
  // 初始化字段表单json结构
  const getListViewJson = useCallback(async () => {
    const res: any = await objectApi.getListViewDetailById({
      id: listViewId,
    });
    const data: any = await objectApi.getObjectById({
      coId: objectId,
      body: ["CustomTable"],
    });
    if (data.code == "200") {
      setFields(data?.data?.customTable.ctFieldList);
      setPcListComponents(res?.data?.objInfo?.pcViewComponentList);
      setMobileListComponents(res?.data?.objInfo?.mobileViewComponentList);
    }
  }, [listViewId]);
  // 获取表单结构信息以及字段信息
  const getFormFieldAndComponent = async () => {
    const res: any = await objectApi.getObjectById({
      coId: objectId,
      body: ["CoListView", "CustomTable"],
    });
    setObjectInfo(res?.data || []);
  };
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
    getListViewJson();
  }, [listViewId]);
  useEffect(() => {
    setTitle("详情页视图设计");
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

  // 处理拖拽进入
  const handleDragOver = useCallback((e: any) => {
    e.preventDefault();
    setIsDrop(true);
    setOverTarget(e.target);
  }, []);
  // 处理拖拽离开
  const handleDragLeave = useCallback((e: any) => {
    e.preventDefault();
    setIsDrop(false);
    setOverTarget(null);
  }, []);
  // 处理拖拽放下
  const handleDragDrop = useCallback((e: any) => {
    e.preventDefault();
    if (!e?.dataTransfer?.getData("text/plain")) return;
    const data: any = JSON?.parse(e?.dataTransfer?.getData("text/plain"));
    const listObj: any = createDetailObj(data?.value);
    addListComponent(listObj);
  }, []);

  // 初始化 SortableJS
  useEffect(() => {
    const container = sortableContainerRef.current;
    if (!container) return;
    const sortableInstance = new Sortable(container, {
      group: {
        name: "shared",
        put: false,
      },
      animation: 150,
      onEnd: (evt) => {
        const { oldIndex, newIndex } = evt;
        if (oldIndex === newIndex) return; // 未改变位置，无需更新
        // 4. 复制原列表，修改顺序（不可直接修改原状态，符合 React 不可变数据规范）
        if (listDesign === "pc") {
          const newList = [...pcListComponents];
          const [movedItem] = newList.splice(oldIndex!, 1);
          newList.splice(newIndex!, 0, movedItem);
          // 5. 更新 React 状态，驱动视图重新渲染
          setPcListComponents(newList);
        } else if (listDesign === "mobile") {
          const newList = [...mobileListComponents];
          const [movedItem] = newList.splice(oldIndex!, 1);
          newList.splice(newIndex!, 0, movedItem);
          // 5. 更新 React 状态，驱动视图重新渲染
          setMobileListComponents(newList);
        }
      },
    });
    // 6. 组件卸载时销毁 Sortable 实例，防止内存泄漏
    return () => {
      sortableInstance.destroy();
    };
  }, [pcListComponents, mobileListComponents]);
  // 初始化表单结构信息以及字段信息
  useEffect(() => {
    if (objectId) {
      getFormFieldAndComponent();
    }
  }, [objectId]);
  return (
    <>
      <Layout className="flex flex-col h-screen overflow-hidden">
        <Top />
        <Layout
          className="flex-1 overflow-hidden"
          style={{ flex: 1, minHeight: "auto" }}
        >
          <Sider width="22%" style={{ background: "#fff" }}>
            <Left />
          </Sider>
          {/* 表单设计区域 */}
          <Content
            className="p-2 flex flex-col"
            onDrop={(e) => {
              e.preventDefault();
              setIsDrop(false);
            }}
          >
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
                        <MyIcon iconName="nova-huifu" size={14} color="gray" />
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
                    <MyIcon iconName="nova-icon_yulan" size={14} color="gray" />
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
                        <MyIcon iconName="nova-tongbu" size={14} color="gray" />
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
                      <MyIcon iconName="nova-shanchu" size={14} color="gray" />
                    </button>
                  )}
                </Tooltip>
              </div>
            </div>
            <div
              className={`flex-1 border-2 p-2 overflow-auto ${
                isDrop ? "border-blue-500" : "border-gray-300"
              } transition-all`}
            >
              <Row ref={sortableContainerRef} gutter={[8, 8]}>
                {pcListComponents?.map((item: any, index: number) => (
                  <Col
                    span={item?.componentSetting?.span || 12}
                    offset={item?.componentSetting?.offset || 0}
                    key={item?.componentId}
                  >
                    <ListDynamicComponent key={item?.value} component={item} />
                  </Col>
                ))}
              </Row>
            </div>
          </Content>
          <Sider
            width="22%"
            style={{ background: "#fff", height: "100%" }}
            className="overflow-hidden"
          >
            <Right />
          </Sider>
        </Layout>
      </Layout>
    </>
  );
};

export default DetailDesign;
