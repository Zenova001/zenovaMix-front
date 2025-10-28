import BaseFieldComponent from "../BaseFieldComponent";
class CustomDateRangePicker extends BaseFieldComponent {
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
   * 构造函数：初始化特有配置
   * @param {Object} options - 配置参数（含父类所需参数）
   */
  constructor(options: any) {
    // 调用父类构造函数，初始化公共属性
    super({
      componentType: "custom_date", // 固定组件类型
      icon: "nova-riqishijian_line", // 固定组件图标
      ...options, // 传入的参数覆盖父类默认
    });
    this.datasetId = options.extendAttributes.datasetId;
    this.processOptionDataScript =
      options.extendAttributes.processOptionDataScript;
    this.radioOptionArrayOri_simpleDataset =
      options.extendAttributes.radioOptionArrayOri_simpleDataset;
    this.radioOptionArray = options.extendAttributes.radioOptionArray;

    //特有配置（默认值 + 传入覆盖）
    this.extendAttributes = {};
  }
}
export default CustomDateRangePicker;
