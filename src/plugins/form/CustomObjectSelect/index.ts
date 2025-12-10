import BaseFieldComponent from "../BaseFieldComponent";
// 对象选择组件类：继承BaseFieldComponent，扩展对象选择特有属性
class CustomObjectSelect extends BaseFieldComponent {
  /**
   * 构造函数：初始化对象选择特有配置
   * @param {Object} options - 对象选择配置参数（含父类所需参数）
   */
  constructor(options: any) {
    // 调用父类构造函数，初始化公共属性
    super({
      componentType: "custom_objectSelect", // 固定组件类型
      icon: "nova-duixiangxuanze", // 固定组件图标
      ...options, // 传入的参数覆盖父类默认（如componentId、label等）
    });

    // 对象选择特有配置（默认值 + 传入覆盖）
    this.extendAttributes = {};
  }
}
export default CustomObjectSelect;
