const object = {
  path: "/sys/object",
  name: "object",
  icon: "crown",
  routes: [
    {
      path: "/sys/object/form",
      name: "form",
      component: "./layout/admin/object/form",
    },
    {
      path: "/sys/object/application",
      name: "application",
      component: "./layout/admin/object/application",
    },
  ],
};
export default object;
