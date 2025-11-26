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
  ],
};
export default Process;
