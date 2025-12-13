const system = {
  path: "/sys/system",
  name: "system",
  icon: "SettingOutlined",
  routes: [
    {
      path: "/sys/system/setting",
      name: "setting",
      component: "./layout/admin/system/setting",
    },
  ],
};
export default system;
