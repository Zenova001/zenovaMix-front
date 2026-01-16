import { applicationApi } from "@/api/methods/application";
import feikong from "@/assets/img/feikong.png";
import MyIcon from "@/components/MyIcon";
import Time from "@/components/Time";
import systemApp from "@/const/systemApp";
import Calendar from "@/pages/layout/front/home/macUI/components/Calendar";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";
import { history, useModel } from "@umijs/max";
import { Modal } from "antd";
import { useEffect, useState } from "react";
import "swiper/css";
import "swiper/css/effect-cards";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import {
  A11y,
  Controller,
  EffectCards,
  Mousewheel,
  Navigation,
  Pagination,
} from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import SortableItem from "./components/sortable";
import "./index.less";
const MacUI = () => {
  const [controlledSwiper, setControlledSwiper] = useState(null);
  const [appList, setAppList]: any = useState([]);
  const [visible, setVisible] = useState(false);
  const [currentCategory, setCurrentCategory]: any = useState({});
  const { initialState, setInitialState } = useModel("@@initialState");
  const [total, setTotal]: any = useState(0);
  // 系统设置
  const [sysSettingVisible, setSysSettingVisible] = useState(false);
  const calcPageBySpan = (
    dataList: any[],
    pageSize: number,
    spanKey = "span"
  ) => {
    // 边界处理：空数组/非法size直接返回空
    if (!Array.isArray(dataList) || dataList.length === 0 || pageSize <= 0) {
      return [];
    }
    const result = []; // 最终分页结果
    let currentPage = []; // 当前页/当前行的元素
    let currentTotalSpan = 0; // 当前页/行已占用的总列数

    for (const item of dataList) {
      const itemSpan = item[spanKey] || 1; // 容错：无span属性则默认占1列
      // 核心判断：当前元素加入后，是否超过每页总列数
      if (currentTotalSpan + itemSpan <= pageSize) {
        // 不超列数：加入当前页，累加占用列数
        currentPage.push(item);
        currentTotalSpan += itemSpan;
      } else {
        // 超列数：当前页封存，新建一页放入当前元素
        result.push(currentPage);
        currentPage = [item];
        currentTotalSpan = itemSpan;
      }
    }

    // 处理最后一页：如果有未封存的元素，补充到结果中
    if (currentPage.length > 0) {
      result.push(currentPage);
    }
    return result;
  };

  const getAppList = async () => {
    const res: any = await applicationApi.getApplicationInfoList({
      page: 1,
      size: 25,
      filterConditionList: [],
    });
    setTotal(res?.data?.total || 0);
    setAppList(
      calcPageBySpan(
        [
          { id: "time", span: 2 },
          { id: "calendar", span: 4 },
        ]
          ?.concat(
            res?.data?.list.map((item: any) => ({
              ...item,
              span: 1,
            })) || []
          )
          ?.concat(systemApp),
        38
      )
    );
  };
  const handleSystemAppClick = (item: any) => {
    if (item.id === "sysSetting") {
      setInitialState({
        ...initialState,
        FrontSetting: true,
      });
    }
    if (item.id === "ai") {
      setInitialState({
        ...initialState,
        AI: true,
      });
    }
  };
  useEffect(() => {
    getAppList();
  }, []);
  const handleDragEnd = (event: any) => {
    const { active, over }: any = event;
    if (active.id !== over.id) {
      const oldIndex = appList.findIndex((item: any) => item.id === active.id);
      const newIndex = appList.findIndex((item: any) => item.id === over.id);
      setAppList(arrayMove(appList, oldIndex, newIndex));
    }
  };
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        delay: 200,
        tolerance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );
  // 处理应用点击事件
  const handleAppClick = (item: any) => {
    if (!initialState?.isMobile) {
      return history.push(`/home/macui/app?appId=${item.id}`);
    }
    history.push(`/home/macui/mobile/form?appId=${item.id}`);
  };
  return (
    <div className="relative h-full home-mac">
      <Swiper
        effect="fade"
        speed={100}
        modules={[
          Navigation,
          Pagination,
          A11y,
          Controller,
          EffectCards,
          Mousewheel,
        ]}
        mousewheel={{
          releaseOnEdges: true,
        }}
        controller={{ control: controlledSwiper }}
        spaceBetween={50}
        pagination={{ clickable: true }}
        slidesPerView={1}
        simulateTouch
        style={{ height: "100%" }}
      >
        {appList?.map((array: any[]) => (
          <SwiperSlide className="mx-auto p-2 pb-7 overflow-auto">
            <DndContext onDragEnd={handleDragEnd} sensors={sensors}>
              <SortableContext items={array?.map((item: any) => item?.id)}>
                <div
                  className="grid p-2 place-content-center grid-flow-row-dense container md:mx-auto md:max-w-[80%] gap-x-8 gap-10 cursor-default"
                  style={{
                    gridTemplateColumns: "repeat(auto-fill, 60px)",
                    gridTemplateRows: "repeat(auto-fill, 60px)",
                    gridAutoFlow: "dense",
                    margin: "0 auto",
                    placeContent: "center",
                  }}
                >
                  {array?.map((item: any) => (
                    <SortableItem
                      id={item?.id}
                      key={item?.id}
                      className={`${
                        item?.id === "time"
                          ? "col-span-2 row-span-2 w-[150px] h-[160px]"
                          : ""
                      } swiper-no-swiping sort-item ${
                        item?.id === "calendar" &&
                        "col-span-4 row-span-4 w-full h-full"
                      } ${
                        item?.id === "ai" ||
                        (/[0-9]+/.test(item?.id) && "col-span-1")
                      }`}
                    >
                      {item?.id === "time" && (
                        <div className="col-span-2">
                          <Time type="page" />
                        </div>
                      )}
                      {item?.id === "calendar" && (
                        <div>
                          <div className="hover:-translate-y-1 transition-all duration-300 relative cursor-pointer">
                            <Calendar />
                          </div>
                          <p className="mt-1 text-center text-white text-xs font-bold">
                            日历
                          </p>
                        </div>
                      )}
                      {/[0-9]+/.test(item.id) && (
                        <div className="flex flex-col items-center justify-center">
                          <div
                            className="hover:-translate-y-1 w-12 h-12 transition-all duration-300 relative cursor-pointer rounded-md overflow-hidden"
                            onClick={() => handleAppClick(item)}
                          >
                            <img
                              src={`${process.env.IMG_URL}${item?.icon}`}
                              className={``}
                              alt=""
                            />
                          </div>
                          <p className="mt-1 text-white text-xs text-center font-bold">
                            {item?.applicationName || ""}
                          </p>
                        </div>
                      )}
                      {systemApp?.find((app) => app.id === item.id) && (
                        <div className="flex flex-col items-center justify-center">
                          <div
                            className="hover:-translate-y-1 transition-all duration-300 relative cursor-pointer rounded-md overflow-hidden"
                            onClick={() => handleSystemAppClick(item)}
                          >
                            <img
                              src={require(`@/assets/img/${
                                systemApp.find((app) => app.id === item.id)
                                  ?.icon || ""
                              }`)}
                              alt="Zenova AI"
                              className={`w-12`}
                            />
                          </div>
                          <p className="mt-1 text-white text-xs text-center font-bold">
                            {systemApp.find((app) => app.id === item.id)
                              ?.name || ""}
                          </p>
                        </div>
                      )}
                    </SortableItem>
                  ))}
                  <SortableItem
                    className={`swiper-no-swiping sort-item col-span-1`}
                    id="feeControl"
                  >
                    <div className="flex flex-col items-center justify-center">
                      <div
                        className="hover:-translate-y-1 transition-all duration-300 relative cursor-pointer rounded-md overflow-hidden"
                        onClick={() => {
                          location.href = "http://183.238.155.227:8805/demo/";
                        }}
                      >
                        <img src={feikong} alt="Zenova AI" className={`w-12`} />
                      </div>
                      <p className="mt-1 text-white text-xs font-bold">
                        费控中心
                      </p>
                    </div>
                  </SortableItem>
                </div>
              </SortableContext>
            </DndContext>
          </SwiperSlide>
        ))}
      </Swiper>
      {/* 应用分类弹窗 */}
      <Modal
        wrapClassName="app-category-modal"
        title={
          <div className="flex justify-between">
            <span>{currentCategory?.categoryName}</span>
            <div>
              <MyIcon iconName="nova-close" size={20} />
            </div>
          </div>
        }
        open={visible}
        destroyOnHidden
        closable={false}
        footer={null}
        centered
        onCancel={() => setVisible(false)}
      >
        <div
          className="w-full grid gap-2 h-80 grid-flow-row-dense container"
          style={{
            gridTemplateColumns: "repeat(5, 1fr)",
          }}
        >
          {currentCategory.applicationModuleList?.map((app: any) => (
            <div
              className="col-span-1 row-span-1 relative overflow-visible"
              key={app.id}
              onClick={() => {
                if (!initialState?.isMobile) {
                  return history.push(`/home/macui/app?appId=${app.id}`);
                }
                history.push(`/home/macui/mobile/form?appId=${app.id}`);
              }}
            >
              <div className="md:hover:-translate-y-1 transition-all duration-300 relative cursor-pointer text-center">
                <MyIcon iconName="nova-crmxitong" size={60} />
              </div>
              <p className="mt-1 text-center text-xs">{app.applicationName}</p>
            </div>
          ))}
        </div>
      </Modal>
      {/* 设置浮层按钮 */}
      <div
        className="cursor-pointer fixed right-1 top-1/2 rounded-2xl flex items-center justify-center box-border overflow-hidden -translate-y-1/2 shadow-md z-10"
        onClick={() => setSysSettingVisible(true)}
      >
        <img src={require("@/assets/img/touchball.png")} width={50} />
      </div>
      {/* 系统设置弹窗 */}
      <Modal
        wrapClassName="system-setting-modal"
        open={sysSettingVisible}
        footer={null}
        width={250}
        centered
        onCancel={() => setSysSettingVisible(false)}
        closable={false}
      >
        <div
          className="w-full grid gap-4"
          style={{
            gridTemplateColumns: "repeat(3, 1fr)",
            gridTemplateRows: " repeat(3, 1fr)",
          }}
        >
          <div
            className="flex flex-col gap-1 items-center justify-center cursor-pointer"
            style={{ gridColumn: "span 3" }}
            onClick={() => {
              setSysSettingVisible(false);
              setInitialState({
                ...initialState,
                AI: true,
              });
            }}
          >
            <MyIcon iconName="nova-AI" size={30} />
            <p className="text-center text-xs">AI工具</p>
          </div>
          <div
            className="flex flex-col gap-1 items-center justify-center cursor-pointer"
            onClick={() => {
              setSysSettingVisible(false);
              setInitialState({
                ...initialState,
                FrontSetting: true,
              });
            }}
          >
            <MyIcon iconName="nova-shezhi" size={30} />
            <p className="text-center text-xs">设置</p>
          </div>
          <div></div>
          <div
            className="flex flex-col gap-1 items-center justify-center cursor-pointer"
            onClick={() => setSysSettingVisible(false)}
          >
            <MyIcon iconName="nova-zhuomian" size={30} />
            <p className="text-center text-xs">桌面</p>
          </div>
          <div
            className="flex flex-col gap-1 items-center justify-center cursor-pointer"
            style={{ gridColumn: "span 3" }}
          >
            <MyIcon iconName="nova-tuichu1" size={30} />
            <p className="text-center text-xs">退出系统</p>
          </div>
        </div>
      </Modal>
    </div>
  );
};
export default MacUI;
