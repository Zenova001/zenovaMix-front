const event = {
  path: "/sys/application",
  name: "application",
  icon: "appstoreAddOutlined",
  routes: [
    {
      path: "/sys/application/manage",
      name: "manage",
      component: "./layout/admin/application/manage",
    },
    {
      path: "/sys/application/list",
      name: "list",
      component: "./layout/admin/application/list",
    },
  ],
};
export default event;
