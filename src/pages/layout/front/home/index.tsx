import wallpaper1 from "@/assets/img/wallpaper/wallpaper-1.png";
import wallpaper2 from "@/assets/img/wallpaper/wallpaper-2.png";
import wallpaper3 from "@/assets/img/wallpaper/wallpaper-3.png";
import setTitle from "@/utils/title";
import { Outlet, useModel } from "@umijs/max";
import { ConfigProvider, theme } from "antd";
import { useEffect, useState } from "react";
import AI from "../components/AI";
import Footer from "../components/footer";
import Header from "../components/header";
import Person from "../components/person";
import FrontSetting from "../components/setting";
const Home = () => {
  const { initialState } = useModel("@@initialState");
  // const [wallpaperList, setWallpaperList] = useState([
  //   "@/assets/img/wallpaper/wallpaper-1.png",
  //   "@/assets/img/wallpaper/wallpaper-2.png",
  //   "@/assets/img/wallpaper/wallpaper-3.png",
  // ]);
  const wallpaperList = [wallpaper1, wallpaper2, wallpaper3];
  const [currentWallpaper, setCurrentWallpaper]: any = useState(
    wallpaperList[0]
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  useEffect(() => {
    // homeApi.getHomeWallpaper().then((res: any) => {
    //   setWallpaperList(res.images);
    //   setCurrentWallpaper(res.images[0]);
    // });
    // 轮播定时器
    const timer = setInterval(() => {
      if (currentIndex === wallpaperList.length - 1) {
        setCurrentIndex(0);
      }
      setCurrentIndex((prevIndex) => {
        // 计算下一个索引，自动循环
        const nextIndex = (prevIndex + 1) % wallpaperList.length;
        // 同步更新当前壁纸
        setCurrentWallpaper(wallpaperList[nextIndex]);
        return nextIndex;
      });
    }, 60000);

    return () => {
      clearInterval(timer);
    };
  }, [currentIndex]);
  useEffect(() => {
    setTitle(`${initialState?.currentUser?.userName || "首页"}`);
  }, [initialState?.currentUser]);
  return (
    <div
      className={`h-screen flex flex-col md:bg-cover transition-all duration-500 animate__animated animate__fadeIn overflow-hidden`}
      style={{
        // backgroundImage: `url(https://cn.bing.com${currentWallpaper.url})`,
        backgroundImage: `url(${currentWallpaper})`,
        // backgroundImage:
        //   "url(https://ts1.tc.mm.bing.net/th/id/R-C.ed586096674db5e06e65a6733b8b2141?rik=gGhA%2bZsIYiGOPg&riu=http%3a%2f%2fp1.qhimgs4.com%2ft01fef6f9d5e69335dd.jpg&ehk=lLVQ4VDuV%2f2CY%2fSon066mWfRqqYvSyxh8PX34e5lLD0%3d&risl=&pid=ImgRaw&r=0)",
        // backgroundRepeat: "no-repeat",
      }}
      id="modal-container"
    >
      <ConfigProvider
        theme={{
          algorithm:
            initialState?.settings?.navTheme === "realDark"
              ? theme.darkAlgorithm
              : theme.defaultAlgorithm,
        }}
      >
        <Header />
        <div className="flex-1 overflow-hidden">
          <Outlet />
        </div>
        <Footer />
        <FrontSetting />
        <Person />
        <AI />
      </ConfigProvider>
    </div>
  );
};
export default Home;
