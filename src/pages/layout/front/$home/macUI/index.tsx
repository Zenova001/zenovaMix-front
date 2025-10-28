import { applicationApi } from "@/api/methods/application";
import MyIcon from "@/components/MyIcon";
import Time from "@/components/Time";
import Calendar from "@/pages/layout/front/$home/macUI/components/Calendar";
import { decryptPermissionInfo } from "@/utils/decrypt";
import { history } from "@umijs/max";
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
  Navigation,
  Pagination,
  Scrollbar,
} from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "./index.less";
const MacUI = () => {
  const [controlledSwiper, setControlledSwiper] = useState(null);
  const [appList, setAppList] = useState([]);
  const [visible, setVisible] = useState(false);
  const [currentCategory, setCurrentCategory]: any = useState({});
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
    setAppList(res?.list || []);
  };
  useEffect(() => {
    getAppList();
  }, []);
  return (
    <div className="h-full overflow-visible relative">
      <Swiper
        effect="fade"
        modules={[
          Navigation,
          Pagination,
          Scrollbar,
          A11y,
          Controller,
          EffectCards,
        ]}
        controller={{ control: controlledSwiper }}
        spaceBetween={50}
        pagination={{ clickable: true }}
        slidesPerView={1}
        style={{ height: "100%" }}
      >
        <SwiperSlide className="cursor-grab">
          <div
            className="grid p-2 h-full grid-flow-row-dense container mx-auto max-w-[80%] gap-x-8 gap-10 cursor-default"
            style={{
              gridTemplateColumns: " repeat(auto-fill, 60px)",
              gridTemplateRows: " repeat(auto-fill, 60px)",
            }}
          >
            <div className="col-span-2 row-span-1">
              <Time type="page" />
            </div>
            {appList.map((item: any) => (
              <div className="col-span-2 row-span-2" key={item.categoryId}>
                <div
                  className="h-full p-1 w-full gap-2 bg-[#00000040] border border-white border-opacity-20 bg-opacity-50 rounded-md grid grid-flow-row-dense"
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
                        key={app.appModuleId}
                      />
                    </div>
                  ))}
                </div>
                <p className="text-white text-center text-xs">
                  {item.categoryName}
                </p>
              </div>
              // <div
              //   className="col-span-1 row-span-1 relative overflow-visible"
              //   key={item.appModuleId}
              //   onClick={() => history.replace("/home/macui/oa-modal")}
              // >
              //   <div className="md:hover:-translate-y-1 transition-all duration-300 relative cursor-pointer text-center">
              //     <MyIcon iconName="nova-OA" size={60} />
              //   </div>
              //   <p className="mt-1 text-white text-center text-xs">
              //     {item.appModuleName}
              //   </p>
              // </div>
            ))}

            <div className="col-span-4 row-span-2">
              <div className="hover:-translate-y-1 transition-all duration-300  relative cursor-pointer">
                <Calendar />
              </div>
              <p className="mt-1 text-white text-center text-xs">日历</p>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>Slide 2</SwiperSlide>
        <SwiperSlide>Slide 3</SwiperSlide>
        <SwiperSlide>Slide 4</SwiperSlide>
      </Swiper>
      {/* 应用分类弹窗 */}
      <Modal
        wrapClassName="app-category-modal"
        title={
          <div className="flex text-white justify-between">
            <span className="text-white">{currentCategory.categoryName}</span>
            <div>
              <MyIcon iconName="close" size={20} color="#fff" />
            </div>
          </div>
        }
        open={visible}
        footer={null}
        // styles={{
        //   content: {
        //     backgroundColor: "rgba(0, 0, 0, .8)",
        //     borderRadius: "5px",
        //   },
        //   header: {
        //     backgroundColor: "transparent",
        //   },
        //   body: {
        //     backgroundColor: "transparent",
        //   },
        // }}
        onCancel={() => setVisible(false)}
      >
        <div
          className="w-full grid h-80 grid-flow-row-dense container"
          style={{
            gridTemplateColumns: "repeat(5, 1fr)",
          }}
        >
          {currentCategory.applicationModuleList?.map((app: any) => (
            <div
              className="col-span-1 row-span-1 relative overflow-visible"
              key={app.appModuleId}
              onClick={() =>
                history.push(`/home/macui/app?appId=${app.appModuleId}`)
              }
            >
              <div className="md:hover:-translate-y-1 transition-all duration-300 relative cursor-pointer text-center">
                <MyIcon iconName="nova-crmxitong" size={60} />
              </div>
              <p className="mt-1 text-white text-center text-xs">
                {app.appModuleName}
              </p>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
};
export default MacUI;
