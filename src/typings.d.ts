declare module "slash2";
declare module "*.css";
declare module "*.less";
declare module "*.scss";
declare module "*.sass";
declare module "*.svg";
declare module "*.png";
declare module "*.jpg";
declare module "*.jpeg";
declare module "*.gif";
declare module "*.bmp";
declare module "*.tiff";
declare module "omit.js";
declare module "numeral";
declare module "mockjs";
declare module "react-fittext";

declare global {
  // 百度地图基础对象
  const BMap: any;
  // 百度地图GL版对象（若使用GL版）
  const BMapGL: any;
}
interface Window {
  BMap: typeof BMap;
  BMapGL: typeof BMapGL; // GL版类型与基础版类似，可复用
  DTFrameLogin: any;
  VConsole: any;
  APP_VERSION: string;
}

declare const REACT_APP_ENV: "test" | "dev" | "pre" | false;
