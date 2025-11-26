import { homeApi } from "@/api/methods/other";
import { Outlet, useModel, useParams } from "@umijs/max";
import { ConfigProvider, theme } from "antd";
import { useEffect, useState } from "react";
import Footer from "../components/footer";
import Header from "../components/header";
import FrontSetting from "../components/setting";

const Home = (props: any) => {
  const params = useParams();
  const { initialState } = useModel("@@initialState");
  const [wallpaperList, setWallpaperList] = useState([]);
  const [currentWallpaper, setCurrentWallpaper]: any = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  useEffect(() => {
    homeApi.getHomeWallpaper().then((res: any) => {
      setWallpaperList(res.images);
      setCurrentWallpaper(res.images[0]);
    });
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
  }, [wallpaperList.length]);

  return (
    <div
      className={`h-screen flex flex-col md:bg-cover transition-all duration-500 animate__animated animate__fadeIn`}
      style={{
        backgroundImage: `url(https://cn.bing.com${currentWallpaper.url})`,
        // backgroundImage:
        //   "url(https://ts1.tc.mm.bing.net/th/id/R-C.ed586096674db5e06e65a6733b8b2141?rik=gGhA%2bZsIYiGOPg&riu=http%3a%2f%2fp1.qhimgs4.com%2ft01fef6f9d5e69335dd.jpg&ehk=lLVQ4VDuV%2f2CY%2fSon066mWfRqqYvSyxh8PX34e5lLD0%3d&risl=&pid=ImgRaw&r=0)",
        backgroundRepeat: "no-repeat",
      }}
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
        <div className="flex-1">
          <Outlet />
        </div>
        <Footer />
        <FrontSetting />
      </ConfigProvider>
    </div>
  );
};
export default Home;
