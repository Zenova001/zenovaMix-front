const Process = {
  path: "/sys/process",
  name: "process",
  icon: "PartitionOutlined",
  routes: [
    {
      path: "/sys/process/processtemplate",
      name: "processTemplate",
      component: "./layout/admin/process/processTemplate",
    },
    {
      path: "/sys/process/processlist",
      name: "processList",
      component: "./layout/admin/process/processList",
    },
  ],
};
export default Process;
