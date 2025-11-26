const dataCenter = {
  path: "/sys/data",
  name: "dataCenter",
  icon: "consoleSqlOutlined",
  routes: [
    {
      path: "/sys/data/dataset",
      name: "dataSet",
      component: "./layout/admin/dataCenter/dataSet",
    },
  ],
};
export default dataCenter;
