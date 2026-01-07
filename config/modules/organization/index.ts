const organization = {
  path: "/sys/organization",
  name: "organization",
  icon: "ApartmentOutlined",
  routes: [
    {
      path: "/sys/organization/people",
      name: "people",
      component: "./layout/admin/organization/people",
    },
    {
      path: "/sys/organization/permission",
      name: "permission",
      component: "./layout/admin/organization/permission",
    },
    {
      path: "/sys/organization/role",
      name: "role",
      component: "./layout/admin/organization/role",
    },
    {
      path: "/sys/organization/cate",
      name: "category",
      component: "./layout/admin/organization/cate",
    },
  ],
};
export default organization;
