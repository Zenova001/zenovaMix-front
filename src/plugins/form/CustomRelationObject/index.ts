import BaseFieldComponent from "../BaseFieldComponent";
// 关联对象选择组件类：继承BaseFieldComponent，扩展关联对象选择特有属性
class CustomRelationObjectSelect extends BaseFieldComponent {
  /**
   * 构造函数：初始化关联对象选择特有配置
   * @param {Object} options - 关联对象选择配置参数（含父类所需参数）
   */
  constructor(options: any) {
    // 调用父类构造函数，初始化公共属性
    super({
      componentType: "custom_relationObjectSelect", // 固定组件类型
      icon: "nova-guanlianduixiang", // 固定组件图标
      ...options, // 传入的参数覆盖父类默认（如componentId、label等）
    });

    // 输入框特有配置（默认值 + 传入覆盖）
    this.extendAttributes = {};
  }
}
export default CustomRelationObjectSelect;
