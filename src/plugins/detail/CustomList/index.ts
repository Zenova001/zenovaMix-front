import BaseListComponent from "../BaseDetailComponent";
// 列表组件类：继承BaseListComponent，扩展列表特有属性
class CustomList extends BaseListComponent {
  /**
   * 构造函数：初始化列表特有配置
   * @param {Object} options - 列表配置参数（含父类所需参数）
   */
  constructor(options: any) {
    // 调用父类构造函数，初始化公共属性
    super({
      componentType: "custom_list", // 固定组件类型
      icon: "nova-shujuliebiao", // 固定组件图标
      ...options, // 传入的参数覆盖父类默认（如componentId、label等）
    });

    // 列表特有配置（默认值 + 传入覆盖）
    this.extendAttributes = {};
  }
}
export default CustomList;
