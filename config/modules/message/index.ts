const message = {
  path: "/sys/message",
  name: "message",
  icon: "BellOutlined",
  routes: [
    {
      path: "/sys/message/template",
      name: "template",
      component: "./layout/admin/message/template",
    },
    {
      path: "/sys/message/data",
      name: "data",
      component: "./layout/admin/message/data",
    },
  ],
};
export default message;
