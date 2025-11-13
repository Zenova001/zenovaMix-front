export default (api: any, opts: any) => {
  // 在HTML尾部添加脚本
  api.addHTMLScripts(() => {
    return [
      {
        // 百度地图
        type: "text/javascript",
        src: "//api.map.baidu.com/api?v=3.0&ak=UvR9fqpyGiXExP8DZtD1AnuNzcqbPEhr",
      },
    ];
  });
};
