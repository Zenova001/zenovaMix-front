import MyIcon from "@/components/MyIcon";
import Time from "@/components/Time";
import { useState } from "react";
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
const MacUI = () => {
  const [controlledSwiper, setControlledSwiper] = useState(null);
  return (
    <div className="h-full">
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
        <SwiperSlide>
          <div
            className="grid  h-full grid-rows-6 container mx-auto max-w-[80%]"
            style={{ gridTemplateColumns: " repeat(13, 1fr)" }}
          >
            <div className="col-span-2 row-span-1">
              <Time type="page" />
            </div>
            <div className="col-span-1 row-span-1 h-[60px] w-[60px] relative overflow-visible">
              <div className="hover:-translate-y-1 transition-all relative cursor-pointer ">
                <MyIcon iconName="nova-oa" size={60} />
              </div>
              <p className="mt-1 text-white text-center text-xs">OA</p>
            </div>
            <div className="col-span-1 row-span-1 h-[60px] w-[60px]">
              <div className="hover:-translate-y-1 transition-all relative cursor-pointer ">
                <MyIcon iconName="nova-crmxitong" size={60} />
              </div>
              <p className="mt-1 text-white text-center text-xs">CRM系统</p>
            </div>

            <div className="col-span-1 row-span-1 h-[60px] w-[60px]">
              <div className="hover:-translate-y-1 transition-all relative cursor-pointer ">
                <MyIcon iconName="nova-biaodan" size={60} />
              </div>
              <p className="mt-1 text-white text-center text-xs">表单设计器</p>
            </div>
            <div className="col-span-1 row-span-1 h-[60px] w-[60px]">
              <div className="hover:-translate-y-1 transition-all relative cursor-pointer ">
                <MyIcon iconName="nova-oa" size={60} />
              </div>
              <p className="mt-1 text-white text-center text-xs">OA</p>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>Slide 2</SwiperSlide>
        <SwiperSlide>Slide 3</SwiperSlide>
        <SwiperSlide>Slide 4</SwiperSlide>
      </Swiper>
    </div>
  );
};
export default MacUI;
