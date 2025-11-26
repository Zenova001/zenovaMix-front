const event = {
  path: "/sys/event",
  name: "event",
  icon: "calculatorOutlined",
  routes: [
    {
      path: "/sys/event/manage",
      name: "manage",
      component: "./layout/admin/event/manage",
    },
  ],
};
export default event;
