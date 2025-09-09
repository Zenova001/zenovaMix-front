const object = {
  path: "/object",
  name: "object",
  icon: "crown",
  routes: [
    {
      path: "/object",
      redirect: "/object/form",
    },
    {
      path: "/object/form",
      name: "form",
      component: "./layout/admin/object/form",
    },
    {
      path: "/object/application",
      name: "application",
      component: "./layout/admin/object/application",
    },
  ],
};
export default object;
