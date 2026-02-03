import BaseListComponent from "../BaseDetailComponent";
// 数据卡片组件类：继承BaseListComponent，扩展数据卡片特有属性
class CustomDataCard extends BaseListComponent {
  /**
   * 构造函数：初始化数据卡片特有配置
   * @param {Object} options - 数据卡片配置参数（含父类所需参数）
   */
  constructor(options: any) {
    // 调用父类构造函数，初始化公共属性
    super({
      componentType: "custom_dataCard", // 固定组件类型
      icon: "nova-icon_shujukapian", // 固定组件图标
      ...options, // 传入的参数覆盖父类默认（如componentId、label等）
    });

    // 输入框特有配置（默认值 + 传入覆盖）
    this.extendAttributes = {};
  }
}
export default CustomDataCard;
