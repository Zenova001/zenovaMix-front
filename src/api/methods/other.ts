import { xyAlovaInstance } from "@/api";

const homeApi = {
  /**
   * 获取首页壁纸
   */
  getHomeWallpaper: (params?: any) => {
    return xyAlovaInstance.Get(
      "/HPImageArchive.aspx?format=js&idx=0&n=8&mkt=zh-CN",
      params
    );
  },
};
export { homeApi };
