import BaseFieldComponent from "../BaseFieldComponent";
// 单选按钮组件类：继承BaseFieldComponent，扩展单选特有属性
class CustomCheckBox extends BaseFieldComponent {
  private datasetId: string;
  private processOptionDataScript: Array<{
    script: string;
    scriptType: string;
  }>;
  private radioOptionArrayOri_simpleDataset: string;
  private radioOptionArray: Array<{
    label: string;
    value: string;
  }>;
  /**
   * 构造函数：初始化单选按钮特有配置
   * @param {Object} options - 单选按钮配置参数（含父类所需参数）
   */
  constructor(options: any) {
    // 调用父类构造函数，初始化公共属性
    super({
      componentType: "custom_checkBox", // 固定组件类型
      icon: "nova-fuxuankuangduoge", // 固定组件图标
      ...options, // 传入的参数覆盖父类默认
    });
    this.datasetId = options.extendAttributes.datasetId;
    this.processOptionDataScript =
      options.extendAttributes.processOptionDataScript;
    this.radioOptionArrayOri_simpleDataset =
      options.extendAttributes.radioOptionArrayOri_simpleDataset;
    this.radioOptionArray = options.extendAttributes.radioOptionArray;

    // 单选按钮特有配置（默认值 + 传入覆盖）
    this.extendAttributes = {
      type: "primary", // 按钮样式：primary（默认）、success、warning等
      textColor: "#ffffff", // 按钮文本颜色（默认白色）
      fill: "#409eff", // 按钮填充色（默认蓝色）
      selectSourceType: "simpleDataset", // 选项数据源：简单数据集（默认）
      datasetId: this.datasetId, // 数据集ID（默认空）
      processOptionDataScript: this.processOptionDataScript, // 选项处理脚本（默认空）
      radioOptionArrayOri_simpleDataset: this.radioOptionArrayOri_simpleDataset, // 原始选项（格式：label|value）
      radioOptionArray: this.radioOptionArray, // 格式化选项（默认：[{label: '是', value: '1'}, {label: '否', value: '0'}]）
      ...this.extendAttributes, // 继承父类的setting并覆盖
    };
  }
}
export default CustomCheckBox;
