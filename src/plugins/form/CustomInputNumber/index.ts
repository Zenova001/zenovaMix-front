import BaseFieldComponent from "../BaseFieldComponent";
// 输入框组件类：继承BaseFieldComponent，扩展输入框特有属性
class CustomInputNumber extends BaseFieldComponent {
  /**
   * 构造函数：初始化输入框特有配置
   * @param {Object} options - 输入框配置参数（含父类所需参数）
   */
  constructor(options: any) {
    // 调用父类构造函数，初始化公共属性
    super({
      componentType: "custom_inputNumber", // 固定组件类型
      icon: "nova-fuhao-shuzishurukuang", // 固定组件图标
      ...options, // 传入的参数覆盖父类默认（如componentId、label等）
    });

    // 输入框特有配置（默认值 + 传入覆盖）
    this.extendAttributes = {};
  }
}
export default CustomInputNumber;
