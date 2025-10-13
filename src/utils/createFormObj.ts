import CustomCascader from "@/plugins/form/CustomCascader";
import CustomCheckBox from "@/plugins/form/CustomCheckBox";
import CustomDate from "@/plugins/form/CustomDate";
import CustomInput from "@/plugins/form/CustomInput";
import CustomInputMoney from "@/plugins/form/CustomInputMoney";
import CustomInputNumber from "@/plugins/form/CustomInputNumber";
import CustomInputPassword from "@/plugins/form/CustomInputPassword";
import CustomInputTextarea from "@/plugins/form/CustomInputTexare";
import CustomRadio from "@/plugins/form/CustomRadio";
import CustomRate from "@/plugins/form/CustomRate";
import CustomSelect from "@/plugins/form/CustomSelect";
import { v4 as uuidv4 } from "uuid";
const createFormObj = (type: string) => {
  if (type === "custom_input") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_input",
      componentName: "输入框",
      componentIcon: "nova-input",
      componentLabel: "输入框",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",
      createTime: new Date(),
      updateTime: new Date(),
      componentSetting: {
        placeholder: "请输入……",
        isHide: false,
        span: 12,
        offset: 0,
        type: "text",
        size: "default",
        isShowLabel: true,
        isShowComponent: false,
        maxLength: 30,
        disabled: false,
      },
      creater: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifiedBy: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {
        type: "text", // 输入框类型：text（默认）、number、password等
        minRows: 2, // 多行输入最小行数（默认2）
        maxRows: 4, // 多行输入最大行数（默认4）
        maxlength: 30, // 最大字符长度（默认30）
        placeholder: "请输入……", // 提示文本（默认）
      },
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomInput(obj);
  }
  if (type === "custom_radio") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_radio",
      componentName: "单选框",
      componentIcon: "nova-24radio",
      componentLabel: "单选框",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",
      createTime: new Date(),
      updateTime: new Date(),
      componentSetting: {
        isHide: false,
        span: 12,
        offset: 0,
        size: "default",
        isShowLabel: true,
        isShowFieldNameSyncLabel: true,
        minRows: 2,
        maxRows: 4,
        disabled: false,
        optionType: "default",
        block: false,
        buttonStyle: "outline",
        options: [
          {
            label: "是",
            value: "1",
          },
          {
            label: "否",
            value: "0",
          },
        ],
      },
      creater: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifiedBy: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {
        type: "text", // 输入框类型：text（默认）、number、password等
        minRows: 2, // 多行输入最小行数（默认2）
        maxRows: 4, // 多行输入最大行数（默认4）
        maxlength: 30, // 最大字符长度（默认30）
        placeholder: "请输入……", // 提示文本（默认）
      },
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomRadio(obj);
  }
  if (type === "custom_date") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_date",
      componentName: "日期时间",
      componentIcon: "nova-24radio",
      componentLabel: "日期时间",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",
      createTime: new Date(),
      updateTime: new Date(),
      componentSetting: {
        isHide: false,
        span: 12,
        offset: 0,
        size: "default",
        isShowLabel: true,
        isShowFieldNameSyncLabel: true,
        minRows: 2,
        maxRows: 4,
        disabled: false,
        disabledDate: () => {},
        format: "",
        order: false,
        inputReadOnly: false,
        minDate: "",
        maxDate: "",
        open: false,
      },
      creater: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifiedBy: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {
        type: "text", // 输入框类型：text（默认）、number、password等
        minRows: 2, // 多行输入最小行数（默认2）
        maxRows: 4, // 多行输入最大行数（默认4）
        maxlength: 30, // 最大字符长度（默认30）
        placeholder: "请输入……", // 提示文本（默认）
      },
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomDate(obj);
  }
  if (type === "custom_checkBox") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_checkBox",
      componentName: "复选框",
      componentIcon: "nova-24radio",
      componentLabel: "复选框",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",
      createTime: new Date(),
      updateTime: new Date(),
      componentSetting: {
        isHide: false,
        span: 12,
        offset: 0,
        size: "default",
        isShowLabel: true,
        isShowFieldNameSyncLabel: true,
        minRows: 2,
        maxRows: 4,
        disabled: false,
        options: [
          {
            label: "唱",
            value: "1",
          },
          {
            label: "跳",
            value: "2",
          },
          {
            label: "rap",
            value: "3",
          },
          {
            label: "篮球",
            value: "4",
          },
        ],
      },
      creater: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifiedBy: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {
        type: "text", // 输入框类型：text（默认）、number、password等
        minRows: 2, // 多行输入最小行数（默认2）
        maxRows: 4, // 多行输入最大行数（默认4）
        maxlength: 30, // 最大字符长度（默认30）
        placeholder: "请输入……", // 提示文本（默认）
      },
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomCheckBox(obj);
  }
  if (type === "custom_select") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_select",
      componentName: "下拉选择框",
      componentIcon: "nova-xialaxuanzekuang",
      componentLabel: "下拉选择框",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",
      createTime: new Date(),
      updateTime: new Date(),
      componentSetting: {
        isHide: false,
        span: 12,
        offset: 0,
        size: "default",
        isShowLabel: true,
        isShowFieldNameSyncLabel: true,
        minRows: 2,
        maxRows: 4,
        disabled: false,
        options: [
          { label: "全部", value: "all" },
          { label: "未解决", value: "open" },
          { label: "已解决", value: "closed" },
          { label: "解决中", value: "processing" },
        ],
      },
      creater: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifiedBy: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {
        type: "text", // 输入框类型：text（默认）、number、password等
        minRows: 2, // 多行输入最小行数（默认2）
        maxRows: 4, // 多行输入最大行数（默认4）
        maxlength: 30, // 最大字符长度（默认30）
        placeholder: "请输入……", // 提示文本（默认）
      },
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomSelect(obj);
  }
  if (type === "custom_addressBook") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_addressBook",
      componentName: "地址本",
      componentIcon: "nova-tongxunlu",
      componentLabel: "地址本",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",
      createTime: new Date(),
      updateTime: new Date(),
      componentSetting: {
        isHide: false,
        span: 12,
        offset: 0,
        isShowLabel: true,
        disabled: false,
        placeholder: "请选择组织架构",
      },
      creater: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifiedBy: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomSelect(obj);
  }
  if (type === "custom_cascader") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_cascader",
      componentName: "级联选择器",
      componentIcon: "nova-jilianxuanzeqi",
      componentLabel: "级联选择器",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",
      createTime: new Date(),
      updateTime: new Date(),
      componentSetting: {
        isHide: false,
        span: 12,
        offset: 0,
        isShowLabel: true,
        disabled: false,
        placeholder: "请选择",
        options: [
          {
            label: "中国",
            value: "1",
            children: [
              {
                label: "北京",
                value: "1-1",
                children: [
                  {
                    label: "东城区",
                    value: "1-1-1",
                  },
                ],
              },
            ],
          },
        ],
      },
      creater: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifiedBy: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomCascader(obj);
  }
  if (type === "custom_inputPassword") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_inputPassword",
      componentName: "密码框",
      componentIcon: "nova-mimakuang",
      componentLabel: "密码框",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",
      createTime: new Date(),
      updateTime: new Date(),
      componentSetting: {
        isHide: false,
        span: 12,
        offset: 0,
        isShowLabel: true,
        disabled: false,
        placeholder: "请输入密码",
      },
      creater: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifiedBy: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomInputPassword(obj);
  }
  if (type === "custom_inputTextarea") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_inputTextarea",
      componentName: "多行输入框",
      componentIcon: "nova-wenbenyu",
      componentLabel: "多行输入框",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",
      createTime: new Date(),
      updateTime: new Date(),
      componentSetting: {
        isHide: false,
        span: 12,
        offset: 0,
        isShowLabel: true,
        disabled: false,
        placeholder: "请输入……",
      },
      creater: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifiedBy: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomInputTextarea(obj);
  }
  if (type === "custom_inputNumber") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_inputNumber",
      componentName: "数字输入框",
      componentIcon: "nova-fuhao-shuzishurukuang",
      componentLabel: "数字输入框",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",
      createTime: new Date(),
      updateTime: new Date(),
      componentSetting: {
        isHide: false,
        span: 12,
        offset: 0,
        isShowLabel: true,
        disabled: false,
        placeholder: "请输入数字",
        min: 0,
        max: 1000000,
      },
      creater: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifiedBy: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomInputNumber(obj);
  }
  if (type === "custom_inputMoney") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_inputMoney",
      componentName: "金额输入框",
      componentIcon: "nova-chongzhi",
      componentLabel: "金额输入框",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",
      createTime: new Date(),
      updateTime: new Date(),
      componentSetting: {
        isHide: false,
        span: 12,
        offset: 0,
        isShowLabel: true,
        disabled: false,
        placeholder: "请输入金额",
        locale: "zh-CN",
        min: 0,
        max: 1000000,
      },
      creater: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifiedBy: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomInputMoney(obj);
  }
  if (type === "custom_rate") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_rate",
      componentName: "评分",
      componentIcon: "nova-pingfen",
      componentLabel: "评分",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",
      createTime: new Date(),
      updateTime: new Date(),
      componentSetting: {
        isHide: false,
        span: 12,
        offset: 0,
        isShowLabel: true,
        disabled: false,
      },
      creater: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifiedBy: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomRate(obj);
  }

  return;
};

export default createFormObj;
