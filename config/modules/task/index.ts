const task = {
  path: "/sys/task",
  name: "task",
  icon: "ScheduleOutlined",
  routes: [
    {
      path: "/sys/task/manage",
      name: "manage",
      component: "./layout/admin/task/manage",
    },
  ],
};
export default task;
