import BaseFieldComponent from "../BaseFieldComponent";
class CustomQRCode extends BaseFieldComponent {
  constructor(options: any) {
    // 调用父类构造函数，初始化公共属性
    super({
      componentType: "custom_qrcode", // 固定组件类型
      icon: "nova-erweima", // 固定组件图标
      ...options, // 传入的参数覆盖父类默认（如componentId、label等）
    });

    // 输入框特有配置（默认值 + 传入覆盖）
    this.extendAttributes = {};
  }
}
export default CustomQRCode;
