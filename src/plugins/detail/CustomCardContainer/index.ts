import BaseFieldComponent from "../BaseDetailComponent";
// 卡片容器组件类：继承BaseFieldComponent，扩展卡片容器特有属性
class CustomCardContainer extends BaseFieldComponent {
  /**
   * 构造函数：初始化卡片容器特有配置
   * @param {Object} options - 卡片容器配置参数（含父类所需参数）
   */
  constructor(options: any) {
    // 调用父类构造函数，初始化公共属性
    super({
      componentType: "custom_cardContainer", // 固定组件类型
      icon: "nova-yeqian", // 固定组件图标
      ...options, // 传入的参数覆盖父类默认（如componentId、label等）
    });

    // 卡片容器特有配置（默认值 + 传入覆盖）
    this.extendAttributes = {
      cards: [], // 卡片列表（默认空数组）
      ...this.extendAttributes, // 继承父类的setting并覆盖
    };
  }
}

export default CustomCardContainer;
