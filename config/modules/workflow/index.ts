const workflow = {
  path: "/sys/workflow",
  name: "workflow",
  icon: "ScheduleOutlined",
  routes: [
    {
      path: "/sys/workflow/manage",
      name: "manage",
      component: "./layout/admin/workflow/manage",
    },
  ],
};
export default workflow;
