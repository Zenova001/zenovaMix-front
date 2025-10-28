interface HrupObjectBriefInfo {
  hrupId: string | number | any;
  hrupName: string | "";
  hrupType: string | "";
  hrupImg: string | "";
}
interface FeComponentEvent {
  eventName: string;

  eventType: string;

  eventDescription: string;

  createTime: Date | any;

  updateTime: Date | any;

  creater: HrupObjectBriefInfo;

  modifiedBy: HrupObjectBriefInfo;

  status: string;

  triggerRule: object | any;

  verificationRule: object | any;
}

// 公共父类：抽象所有字段组件的基础属性和默认配置
class BaseFieldComponent {
  /**
   * 构造函数：初始化公共属性
   * @param {Object} options - 组件配置参数（差异化属性通过该参数传入）
   * @param {string} options.componentId - 组件唯一ID
   * @param {string} options.componentType - 组件类型（如custom_input）
   * @param {string} options.label - 组件标签（显示名称）
   * @param {string} options.icon - 组件图标标识
   * @param {Object} [options.setting={}] - 组件样式/功能配置
   * @param {Object} [options.fieldInfo={}] - 字段元信息（如是否必填、长度等）
   */
  isPreset: boolean;
  componentCategory: string;
  componentId: string;
  componentType: string;
  componentName: string;
  componentLabel: string;
  componentIcon: string;
  componentValue: string | [];
  componentEvents: Array<FeComponentEvent>;
  componentStyles: string | "";
  fieldValue: string | [];
  createTime: Date | any;
  updateTime: Date | any;
  creater: HrupObjectBriefInfo;
  modifiedBy: HrupObjectBriefInfo;
  extendAttributes: object | any;
  componentSetting:
    | object
    | {
        isHide: boolean;
        span: number;
        offset: number;
        size: string;
        isShowLabel: boolean;
        isShowFieldNameSyncLabel: boolean;
        disabled: boolean;
      };
  fieldInfo:
    | object
    | {
        componentId: string;
        creater: string;
        modifiedBy: string;
        createTime: string;
        updateTime: string;
        status: number;
        fieldType: string;
        isValueUnique: boolean;
        isNotNull: boolean;
        isUnsigned: boolean;
        fieldLength: number;
        fieldChooseOption: [];
        digitsNumber: number;
        decimalPlaces: number;
        coreFieldName: string;
        showFieldName: string;
        fieldComment: string;
        defaultValue: string;
      };
  editAuthorityArray: Array<HrupObjectBriefInfo>;
  viewAuthorityArray: Array<HrupObjectBriefInfo>;
  constructor(options: BaseFieldComponent) {
    // 公共固定属性
    this.isPreset = false; // 非预设组件
    this.componentCategory = "field"; // 组件分类：字段类
    this.componentId = options.componentId; // 组件唯一ID（必传）
    this.componentType = options.componentType; // 组件类型（必传）
    this.componentLabel = options.componentLabel; // 组件显示标签（必传）
    this.componentIcon = options.componentIcon; // 组件图标（必传）
    this.componentName = options.componentName;
    this.fieldValue = options.fieldValue || ""; // 组件默认值（空）
    this.createTime = new Date(); // 创建时间（默认当前时间）
    this.updateTime = new Date(); // 更新时间（默认当前时间）
    this.creater = {
      hrupId: null,
      hrupName: "",
      hrupType: "",
      hrupImg: "",
    }; // 创建人（默认空）
    this.modifiedBy = {
      hrupId: null,
      hrupName: "",
      hrupType: "",
      hrupImg: "",
    }; // 修改人（默认空）
    this.extendAttributes = {}; // 扩展数据（默认空对象）
    this.componentValue = ""; // 组件默认值（空）
    this.componentEvents = []; // 组件事件绑定（默认无）
    this.componentStyles = options.componentStyles || ""; // 组件自定义样式（默认空）
    // 组件配置（默认值 + 传入覆盖）
    this.componentSetting = {
      isHide: false, // 是否隐藏（默认显示）
      span: 12, // 布局占比（默认12/24）
      offset: 0, // 布局偏移（默认0）
      size: "default", // 组件尺寸（默认中等）
      isShowLabel: true, // 是否显示标签（默认显示）
      isShowFieldNameSyncLabel: true, // 标签是否同步字段名（默认同步）
      disabled: false, // 是否禁用（默认启用）
      ...options.componentSetting, // 传入的setting覆盖默认值
    };

    // 字段元信息（默认值 + 传入覆盖）
    this.fieldInfo = {
      componentId: null,
      creater: null,
      modifiedBy: null,
      createTime: null,
      updateTime: null,
      status: 1, // 字段状态：1=启用（默认）
      fieldType: null,
      isValueUnique: false, // 值是否唯一（默认否）
      isNotNull: false, // 是否非空（默认否）
      isUnsigned: false, // 是否无符号（默认否）
      fieldLength: null,
      fieldChooseOption: [], // 选项列表（默认空）
      digitsNumber: null,
      decimalPlaces: null,
      coreFieldName: null,
      showFieldName: null,
      fieldComment: null,
      defaultValue: null, // 默认值（默认空）
      ...options.fieldInfo, // 传入的fieldInfo覆盖默认值
    };

    // 权限配置（默认空数组）
    this.editAuthorityArray = []; // 编辑权限角色列表
    this.viewAuthorityArray = []; // 查看权限角色列表
  }
}
export default BaseFieldComponent;
