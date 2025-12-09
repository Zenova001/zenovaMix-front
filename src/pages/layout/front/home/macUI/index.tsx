import { applicationApi } from "@/api/methods/application";
import MyIcon from "@/components/MyIcon";
import Time from "@/components/Time";
import systemApp from "@/const/systemApp";
import Calendar from "@/pages/layout/front/home/macUI/components/Calendar";
import { decryptPermissionInfo } from "@/utils/decrypt";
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
  // 系统设置
  const [sysSettingVisible, setSysSettingVisible] = useState(false);
  const getAppList = async () => {
    const userRBAC = decryptPermissionInfo();
    const res: any = await applicationApi.getApplicationInfo({
      page: 1,
      size: 25,
      hrupIdList: userRBAC.hrupIdArray,
      filterConditionList: [
        {
          condition: "=",
          field: "1",
          logicalConnectionWord: "AND",
          value: "1",
        },
        {
          condition: "=",
          field: "status",
          logicalConnectionWord: "AND",
          value: "1",
        },
      ],
    });
    setAppList(
      [{ categoryId: "time" }]
        .concat(res?.list || [])
        .concat(systemApp)
        .concat([{ categoryId: "calendar" }]) || []
    );
  };
  const handleSystemAppClick = (item: any) => {
    if (item.categoryId === "sysSetting") {
      setInitialState({
        ...initialState,
        FrontSetting: true,
      });
    }
    if (item.categoryId === "ai") {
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
      const oldIndex = appList.findIndex(
        (item: any) => item.categoryId === active.id
      );
      const newIndex = appList.findIndex(
        (item: any) => item.categoryId === over.id
      );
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
        <SwiperSlide className="mx-auto p-2 pb-7 overflow-auto">
          <DndContext onDragEnd={handleDragEnd} sensors={sensors}>
            <SortableContext
              items={appList.map((item: any) => item.categoryId)}
            >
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
                {appList.map((item: any) => (
                  <SortableItem
                    id={item.categoryId}
                    key={item.categoryId}
                    className={`${
                      item.categoryId === "time" ||
                      /[0-9]+/.test(item.categoryId)
                        ? "col-span-2 row-span-2 w-[150px] h-[160px]"
                        : ""
                    } swiper-no-swiping sort-item ${
                      item.categoryId === "calendar" &&
                      "col-span-4 row-span-4 w-full h-full"
                    } ${item.categoryId === "ai" && "col-span-1"}`}
                  >
                    {item.categoryId === "time" && (
                      <div className="col-span-2">
                        <Time type="page" />
                      </div>
                    )}
                    {item.categoryId === "calendar" && (
                      <div>
                        <div className="hover:-translate-y-1 transition-all duration-300 relative cursor-pointer">
                          <Calendar />
                        </div>
                        <p className="mt-1 text-center text-white text-xs font-bold">
                          日历
                        </p>
                      </div>
                    )}
                    {/[0-9]+/.test(item.categoryId) && (
                      <div className="h-full relative">
                        <div
                          className="p-1 h-full w-full gap-2 bg-[#0000006c] border border-white border-opacity-35 bg-opacity-50 rounded-md grid grid-flow-row-dense"
                          style={{
                            gridTemplateColumns: "repeat(5, 1fr)",
                            gridTemplateRows: " repeat(5, 1fr)",
                          }}
                          onClick={() => {
                            setCurrentCategory(item);
                            setVisible(true);
                          }}
                        >
                          {item.applicationModuleList.map((app: any) => (
                            <div
                              className="flex items-center justify-center"
                              key={app.appModuleId}
                            >
                              <MyIcon
                                iconName="nova-crmxitong"
                                size={18}
                                key={app?.appModuleId || ""}
                              />
                            </div>
                          ))}
                        </div>
                        <p className="text-center text-white font-bold text-xs font-[sans-serif] absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[100%]">
                          {item?.categoryName || ""}
                        </p>
                      </div>
                    )}
                    {systemApp.find(
                      (app) => app.categoryId === item.categoryId
                    ) && (
                      <div className="flex flex-col items-center justify-center">
                        <div
                          className="hover:-translate-y-1 transition-all duration-300 relative cursor-pointer rounded-md overflow-hidden"
                          onClick={() => handleSystemAppClick(item)}
                        >
                          <img
                            src={require(`@/assets/img/${
                              systemApp.find(
                                (app) => app.categoryId === item.categoryId
                              )?.icon || ""
                            }`)}
                            alt="Zenova AI"
                            className={`w-12`}
                          />
                        </div>
                        <p className="mt-1 text-white text-xs font-bold">
                          {systemApp.find(
                            (app) => app.categoryId === item.categoryId
                          )?.name || ""}
                        </p>
                      </div>
                    )}
                  </SortableItem>
                ))}
              </div>
            </SortableContext>
          </DndContext>
        </SwiperSlide>
        <SwiperSlide>
          <div className="h-full">Slide 2</div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="h-full">Slide 3</div>
        </SwiperSlide>
        <SwiperSlide>Slide 4</SwiperSlide>
      </Swiper>
      {/* 应用分类弹窗 */}
      <Modal
        wrapClassName="app-category-modal"
        title={
          <div className="flex justify-between">
            <span>{currentCategory.categoryName}</span>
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
              key={app.appModuleId}
              onClick={() => {
                if (!initialState?.isMobile) {
                  return history.push(
                    `/home/macui/app?appId=${app.appModuleId}`
                  );
                }
                history.push(
                  `/home/macui/mobile/form?appId=${app.appModuleId}`
                );
              }}
            >
              <div className="md:hover:-translate-y-1 transition-all duration-300 relative cursor-pointer text-center">
                <MyIcon iconName="nova-crmxitong" size={60} />
              </div>
              <p className="mt-1 text-center text-xs">{app.appModuleName}</p>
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
