/**
 * @name umi 的路由配置
 * @description 只支持 path,component,routes,redirect,wrappers,name,icon 的配置
 * @param path  path 只支持两种占位符配置，第一种是动态参数 :id 的形式，第二种是 * 通配符，通配符只能出现路由字符串的最后。
 * @param component 配置 location 和 path 匹配后用于渲染的 React 组件路径。可以是绝对路径，也可以是相对路径，如果是相对路径，会从 src/pages 开始找起。
 * @param routes 配置子路由，通常在需要为多个路径增加 layout 组件时使用。
 * @param redirect 配置路由跳转
 * @param wrappers 配置路由组件的包装组件，通过包装组件可以为当前的路由组件组合进更多的功能。 比如，可以用于路由级别的权限校验
 * @param name 配置路由的标题，默认读取国际化文件 menu.ts 中 menu.xxxx 的值，如配置 name 为 login，则读取 menu.ts 中 menu.login 的取值作为标题
 * @param icon 配置路由的图标，取值参考 https://ant.design/components/icon-cn， 注意去除风格后缀和大小写，如想要配置图标为 <StepBackwardOutlined /> 则取值应为 stepBackward 或 StepBackward，如想要配置图标为 <UserOutlined /> 则取值应为 user 或者 User
 * @doc https://umijs.org/docs/guides/routes
 */

import modules from "./modules";

export default [
  {
    path: "*",
    layout: false,
    component: "./404",
  },
  {
    path: "/sys",
    redirect: "/sys/agent",
  },
  {
    path: "/",
    redirect: "/home/macui",
  },
  {
    name: "login",
    path: "/login",
    layout: false,
    component: "./login",
  },
  {
    path: "/sys/formdesign",
    name: "formDesign",
    layout: false,
    component: "./layout/admin/formDesign",
    wrappers: ["@/wrappers/auth"],
  },
  {
    path: "/sys/listdesign",
    name: "listDesign",
    layout: false,
    component: "./layout/admin/listDesign",
    wrappers: ["@/wrappers/auth"],
  },
  {
    path: "/sys/detaildesign",
    name: "detailDesign",
    layout: false,
    component: "./layout/admin/detailDesign",
    wrappers: ["@/wrappers/auth"],
  },
  {
    path: "/home",
    name: "home",
    layout: false,
    component: "./layout/front/home",
    wrappers: ["@/wrappers/auth"],
    routes: [
      {
        path: "/home/macui",
        name: "macui",
        layout: false,
        component: "./layout/front/home/macUI",
      },
      {
        path: "/home/windowsui",
        name: "windowsui",
        layout: false,
        component: "./layout/front/home/windowsUI",
      },
      {
        path: "/home/:uiType/:modalName",
        name: "modal",
        layout: false,
        component: "./layout/front/home/Modal",
      },
    ],
  },
  {
    path: "/home/:uiType/mobile",
    name: "mobile",
    layout: false,
    component: "./layout/front/home/Mobile",
    routes: [
      {
        path: "/home/:uiType/mobile/form",
        name: "form",
        layout: false,
        component: "./layout/front/home/Mobile/form",
      },
      {
        path: "/home/:uiType/mobile/data",
        name: "data",
        layout: false,
        component: "./layout/front/home/Mobile/data",
      },
      {
        path: "/home/:uiType/mobile/add",
        name: "add",
        layout: false,
        component: "./layout/front/home/Mobile/add",
      },
      {
        path: "/home/:uiType/mobile/detail",
        name: "detail",
        layout: false,
        component: "./layout/front/home/Mobile/detail",
      },
      {
        path: "/home/:uiType/mobile/edit",
        name: "edit",
        layout: false,
        component: "./layout/front/home/Mobile/edit",
      },
    ],
  },
  {
    path: "/sys/application/detail",
    name: "detail",
    layout: false,
    component: "./layout/admin/application/detail",
    title: "应用详情",
    wrappers: ["@/wrappers/auth"],
  },
  ...modules,
];
