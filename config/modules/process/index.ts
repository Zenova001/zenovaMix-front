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
    {
      path: "/sys/process/processdata",
      name: "processData",
      component: "./layout/admin/process/processData",
    },
  ],
};
export default Process;
