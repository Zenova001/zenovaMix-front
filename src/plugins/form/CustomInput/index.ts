import BaseFieldComponent from "../BaseFieldComponent";
// 输入框组件类：继承BaseFieldComponent，扩展输入框特有属性
class CustomInput extends BaseFieldComponent {
  /**
   * 构造函数：初始化输入框特有配置
   * @param {Object} options - 输入框配置参数（含父类所需参数）
   */
  constructor(options: any) {
    // 调用父类构造函数，初始化公共属性
    super({
      componentType: "custom_input", // 固定组件类型
      icon: "nova-input", // 固定组件图标
      ...options, // 传入的参数覆盖父类默认（如componentId、label等）
    });

    // 输入框特有配置（默认值 + 传入覆盖）
    this.extendAttributes = {
      type: "text", // 输入框类型：text（默认）、number、password等
      minRows: 2, // 多行输入最小行数（默认2）
      maxRows: 4, // 多行输入最大行数（默认4）
      maxlength: 30, // 最大字符长度（默认30）
      placeholder: "请输入……", // 提示文本（默认）
      ...this.extendAttributes, // 继承父类的setting并覆盖
    };
  }
}
export default CustomInput;
