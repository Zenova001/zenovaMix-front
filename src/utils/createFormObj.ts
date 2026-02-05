import CustomBarCode from "@/plugins/form/CustomBarCode";
import CustomButton from "@/plugins/form/CustomButton";
import CustomCardContainer from "@/plugins/form/CustomCardContainer";
import CustomCascader from "@/plugins/form/CustomCascader";
import CustomDate from "@/plugins/form/CustomDatePicker";
import CustomDateRangePicker from "@/plugins/form/CustomDateRangePicker";
import CustomDetailedTable from "@/plugins/form/CustomDetailedTable";
import CustomDivider from "@/plugins/form/CustomDivider";
import CustomEditor from "@/plugins/form/CustomEditor";
import CustomInput from "@/plugins/form/CustomInput";
import CustomInputMoney from "@/plugins/form/CustomInputMoney";
import CustomInputNumber from "@/plugins/form/CustomInputNumber";
import CustomInputPassword from "@/plugins/form/CustomInputPassword";
import CustomInputTextarea from "@/plugins/form/CustomInputTexare";
import CustomMap from "@/plugins/form/CustomMap";
import CustomObjectSelect from "@/plugins/form/CustomObjectSelect";
import CustomQRCode from "@/plugins/form/CustomQRCode";
import CustomRadio from "@/plugins/form/CustomRadio";
import CustomRate from "@/plugins/form/CustomRate";
import CustomRelationObjectSelect from "@/plugins/form/CustomRelationObject";
import CustomSelect from "@/plugins/form/CustomSelect";
import CustomSteps from "@/plugins/form/CustomSteps";
import CustomSwitch from "@/plugins/form/CustomSwitch";
import CustomTabContainer from "@/plugins/form/CustomTabContainer";
import CustomTableHeader from "@/plugins/form/CustomTableHeader";
import CustomTemplateImport from "@/plugins/form/CustomTemplateImport";
import CustomUpload from "@/plugins/form/CustomUpload";
import CustomDateTimePicker from "@/plugins/form/CutomDateTimePicker";
import CustomTableContainer from "@/plugins/form/CustomTableContainer";
import CustomGridContainer from "@/plugins/form/CustomGridContainer";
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
        tooltip: "",
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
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
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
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
  if (type === "custom_checkBox") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_checkBox",
      componentName: "复选框",
      componentIcon: "nova-fuxuankuangduoge",
      componentLabel: "复选框",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",

      componentSetting: {
        isHide: false,
        span: 12,
        offset: 0,
        size: "default",
        isShowLabel: true,
        isShowFieldNameSyncLabel: true,
        disabled: false,
        optionType: "default",
        block: false,
        buttonStyle: "outline",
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
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomRadio(obj);
  }
  if (type === "custom_datePicker") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_datePicker",
      componentName: "日期时间",
      componentIcon: "nova-24radio",
      componentLabel: "日期时间",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",
      componentSetting: {
        isHide: false,
        span: 12,
        offset: 0,
        size: "default",
        isShowLabel: true,
        isShowFieldNameSyncLabel: true,
        disabled: false,
        picker: "date",
        multiple: false,
        format: "",
        order: false,
        inputReadOnly: false,
        minDate: "",
        maxDate: "",
        disabledDate: "none",
        placeholder: "请选择日期时间",
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomDate(obj);
  }
  if (type === "custom_dateTimePicker") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_dateTimePicker",
      componentName: "时间选择器",
      componentIcon: "nova-renyishijiandian",
      componentLabel: "时间选择器",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",

      componentSetting: {
        isHide: false,
        span: 12,
        offset: 0,
        size: "default",
        isShowLabel: true,
        isShowFieldNameSyncLabel: true,
        format: "",
        picker: "time",
        disabled: false,
        placeholder: "请输入……", // 提示文本（默认）
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomDateTimePicker(obj);
  }
  if (type === "custom_dateRangePicker") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_dateRangePicker",
      componentName: "日期范围选择器",
      componentIcon: "nova-riqiqujianshuru",
      componentLabel: "日期范围选择器",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",

      componentSetting: {
        isHide: false,
        span: 12,
        offset: 0,
        size: "default",
        isShowLabel: true,
        isShowFieldNameSyncLabel: true,
        format: "",
        picker: "date",
        disabled: false,
        placeholder: "请输入……", // 提示文本（默认）
        minDate: "",
        maxDate: "",
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomDateRangePicker(obj);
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
      componentSetting: {
        isHide: false,
        span: 12,
        offset: 0,
        size: "default",
        isShowLabel: true,
        isShowFieldNameSyncLabel: true,
        maxCount: 1,
        mode: "multiple",
        disabled: false,
        placeholder: "请输入……", // 提示文本（默认）
        options: [
          { label: "全部", value: "all" },
          { label: "未解决", value: "open" },
          { label: "已解决", value: "closed" },
          { label: "解决中", value: "processing" },
        ],
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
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

      componentSetting: {
        isHide: false,
        span: 12,
        offset: 0,
        isShowLabel: true,
        disabled: false,
        placeholder: "请选择组织架构",
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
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

      componentSetting: {
        isHide: false,
        span: 12,
        offset: 0,
        isShowLabel: true,
        disabled: false,
        placeholder: "请选择",
        options: [
          {
            label: "浙江",
            value: "浙江",
            children: [
              {
                label: "杭州",
                value: "杭州",
              },
              {
                label: "宁波",
                value: "宁波",
                children: [
                  {
                    label: "街道",
                    value: "街道",
                    children: [
                      {
                        label: "小区1",
                        value: "小区1",
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            label: "江苏",
            value: "江苏",
            children: [
              {
                label: "南京",
                value: "南京",
              },
              {
                label: "苏州",
                value: "苏州",
                children: [
                  {
                    label: "街道",
                    value: "街道",
                    children: [
                      {
                        label: "小区2",
                        value: "小区2",
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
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
      componentId: uuidv4(),
      componentCategory: "field",
      componentType: "custom_inputPassword",
      componentName: "密码框",
      componentIcon: "nova-mimakuang",
      componentLabel: "密码框",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",

      componentSetting: {
        isHide: false,
        span: 12,
        offset: 0,
        isShowLabel: true,
        disabled: false,
        placeholder: "请输入密码",
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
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

      componentSetting: {
        isHide: false,
        span: 12,
        offset: 0,
        isShowLabel: true,
        disabled: false,
        placeholder: "请输入……",
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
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
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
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
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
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

      componentSetting: {
        isHide: false,
        span: 12,
        offset: 0,
        isShowLabel: true,
        disabled: false,
        count: 5,
        allowHalf: true,
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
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
  if (type === "custom_switch") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_switch",
      componentName: "开关",
      componentIcon: "nova-kaiguan",
      componentLabel: "开关",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",

      componentSetting: {
        isHide: false,
        span: 12,
        offset: 0,
        isShowLabel: true,
        disabled: false,
        size: "default",
        unCheckedChildren: "",
        checkedChildren: "",
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomSwitch(obj);
  }
  if (type === "custom_button") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_button",
      componentName: "按钮",
      componentIcon: "nova-anniu1",
      componentLabel: "按钮",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",

      componentSetting: {
        isHide: false,
        span: 12,
        offset: 0,
        isShowLabel: false,
        disabled: false,
        shape: "default",
        size: "middle",
        type: "default",
        label: "按钮",
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomButton(obj);
  }
  if (type === "custom_qrcode") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_qrcode",
      componentName: "二维码",
      componentIcon: "nova-erweima",
      componentLabel: "二维码",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",

      componentSetting: {
        isHide: false,
        span: 12,
        offset: 0,
        isShowLabel: true,
        disabled: false,
        errorLevel: "M",
        bordered: true,
        bgColor: "transparent",
        color: "#000",
        size: 160,
        iconSize: "",
        icon: "",
        type: "canvas",
        value: "https://ant.design/",
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomQRCode(obj);
  }
  if (type === "custom_barcode") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_barcode",
      componentName: "条形码",
      componentIcon: "nova-tiaoxingma",
      componentLabel: "条形码",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",

      componentSetting: {
        isHide: false,
        span: 12,
        offset: 0,
        isShowLabel: true,
        disabled: false,
        displayValue: true,
        width: 2,
        type: "CODE128",
        value: "https://ant.design/",
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomBarCode(obj);
  }
  if (type === "custom_slider") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_slider",
      componentName: "滑动条",
      componentIcon: "nova-huakuai",
      componentLabel: "滑动条",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",

      componentSetting: {
        isHide: false,
        span: 12,
        offset: 0,
        isShowLabel: true,
        disabled: false,
        max: 10,
        min: 0,
        range: false,
        value: 0,
        reverse: false,
        step: 1,
        dots: false,
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomBarCode(obj);
  }
  if (type === "custom_detailedTable") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: "table-form-design-" + uuidv4(),
      componentType: "custom_detailedTable",
      componentName: "详细表格",
      componentIcon: "nova-caigoufapiaomingxibiao",
      componentLabel: "详细表格",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",
      componentSetting: {
        isHide: false,
        span: 24,
        offset: 0,
        isShowLabel: true,
        disabled: false,
        layout: "vertical",
        columns: [],
        isShowOperation: false,
        operationList: [],
        data: [],
        operationConfig: {
          componentId: uuidv4(),
          componentLabel: "操作列",
          componentType: "custom_operation",
          componentSetting: {
            isShowOperation: true,
            operations: [
              {
                label: "新增",
                type: "add",
                event: "",
                color: "primary",
              },
              {
                label: "删除",
                type: "remove",
                event: "",
                color: "danger",
              },
              {
                label: "编辑",
                type: "edit",
                event: "",
                color: "blue",
              },
            ],
            size: "default",
          },
        },
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomDetailedTable(obj);
  }
  if (type === "custom_upload") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_upload",
      componentName: "上传文件",
      componentIcon: "nova-yunshangchuan",
      componentLabel: "上传文件",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",

      componentSetting: {
        isHide: false,
        span: 24,
        offset: 0,
        isShowLabel: true,
        disabled: false,
        action: "",
        maxCount: 1,
        multiple: false,
        listType: "picture-card",
        name: "file",
        pastable: true,
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomUpload(obj);
  }
  if (type === "custom_steps") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_steps",
      componentName: "步骤条",
      componentIcon: "nova-dagang-buzhoutiao_buzhoutiao",
      componentLabel: "步骤条",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",

      componentSetting: {
        isHide: false,
        span: 24,
        offset: 0,
        isShowLabel: true,
        disabled: false,
        value: "",
        items: [
          {
            title: "Finished",
            description: "已完成",
            status: "finish",
          },
          {
            title: "In Progress",
            description: "进行中",
            status: "progress",
          },
          {
            title: "Waiting",
            description: "待处理",
            status: "wait",
          },
        ],
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomSteps(obj);
  }
  if (type === "custom_tableHeader") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_tableHeader",
      componentName: "表格头",
      componentIcon: "nova-a-duobiaotou15x",
      componentLabel: "表格头",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",

      componentSetting: {
        isHide: false,
        span: 24,
        offset: 0,
        isShowLabel: true,
        disabled: false,
        columns: [],
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomTableHeader(obj);
  }
  if (type === "custom_map") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_map",
      componentName: "地图",
      componentIcon: "nova-ditu",
      componentLabel: "地图",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",

      componentSetting: {
        isHide: false,
        span: 24,
        offset: 0,
        isShowLabel: true,
        disabled: false,
        center: {
          lat: 30.268552,
          lng: 120.132222,
        },
        zoom: 15,
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomMap(obj);
  }
  if (type === "custom_divider") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_divider",
      componentName: "分割线",
      componentIcon: "nova-fengexian",
      componentLabel: "分割线",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",

      componentSetting: {
        isHide: false,
        span: 24,
        offset: 0,
        isShowLabel: true,
        disabled: false,
        text: "分割线",
        orientation: "start",
        variant: "dashed",
        size: "small",
        type: "horizontal",
        plain: true,
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomDivider(obj);
  }
  if (type === "custom_editor") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_editor",
      componentName: "富文本",
      componentIcon: "nova-fuwenbenbianjiqi_ziti",
      componentLabel: "富文本",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",

      componentSetting: {
        isHide: false,
        span: 24,
        offset: 0,
        isShowLabel: true,
        disabled: false,
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomEditor(obj);
  }
  if (type === "custom_templateImport") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_templateImport",
      componentName: "模板导入",
      componentIcon: "nova-HTMLmoban",
      componentLabel: "模板导入",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",

      componentSetting: {
        isHide: false,
        span: 24,
        offset: 0,
        isShowLabel: true,
        disabled: false,
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomTemplateImport(obj);
  }
  if (type === "custom_objectSelect") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_objectSelect",
      componentName: "对象选择",
      componentIcon: "nova-duixiangxuanze",
      componentLabel: "对象选择",
      componentValue: [],
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",
      componentSetting: {
        isHide: false,
        span: 24,
        offset: 0,
        isShowLabel: true,
        disabled: false,
        placeholder: "请选择对象",
        objectData: [],
        emtySelectTip: "尚未选择任何对象",
        type: "single",
        fixedObjectId: "",
        showFields: [],
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomObjectSelect(obj);
  }
  if (type === "custom_tabContainer") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_tabContainer",
      componentName: "选项卡容器",
      componentIcon: "nova-duixiangxuanze",
      componentLabel: "选项卡容器",
      componentValue: [],
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",
      componentSetting: {
        isHide: false,
        title: "选项卡容器",
        span: 24,
        offset: 0,
        isShowLabel: false,
        disabled: false,
        tabList: [],
        tabChildComponentList: [],
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomTabContainer(obj);
  }
  if (type === "custom_cardContainer") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_cardContainer",
      componentName: "卡片容器",
      componentIcon: "nova-duixiangxuanze",
      componentLabel: "卡片容器",
      componentValue: [],
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",
      componentSetting: {
        isHide: false,
        span: 24,
        offset: 0,
        isShowLabel: false,
        disabled: false,
        columns: [],
        title: "卡片容器",
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomCardContainer(obj);
  }
  if (type === "custom_relationObjectSelect") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_relationObjectSelect",
      componentName: "关联对象选择",
      componentIcon: "nova-guanlianduixiang",
      componentLabel: "关联对象选择",
      componentValue: [],
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",
      componentSetting: {
        isHide: false,
        span: 24,
        offset: 0,
        isShowLabel: true,
        disabled: false,
        relationObject: "",
        fixedFormView: "",
        
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {},
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomRelationObjectSelect(obj);
  }
  // 表格容器
  if (type === "custom_tableContainer") {
    const obj = {
      isPreset: false,
      componentCategory: "container",
      componentId: uuidv4(),
      componentType: "custom_tableContainer",
      componentName: "表格容器",
      componentIcon: "nova-biaoge",
      componentLabel: "表格容器",
      componentValue: [],
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",
      componentSetting: {
        isHide: false,
        span: 24,
        offset: 0,
        isShowLabel: false,
        disabled: false,
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {
        rows: 2,
        cols: 2,
        cellComponents: {},
        mergedCells: [],
        showBorder: true,
        borderStyle: "solid",
        borderColor: "#e8e8e8",
        borderWidth: 1,
        headerConfig: {
          show: false,
          labels: [],
          bgColor: "#fafafa",
        },
      },
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomTableContainer(obj);
  }
  // 栅格容器
  if (type === "custom_gridContainer") {
    const obj = {
      isPreset: false,
      componentCategory: "container",
      componentId: uuidv4(),
      componentType: "custom_gridContainer",
      componentName: "栅格容器",
      componentIcon: "nova-zhage",
      componentLabel: "栅格容器",
      componentValue: [],
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",
      componentSetting: {
        isHide: false,
        span: 24,
        offset: 0,
        isShowLabel: false,
        disabled: false,
      },
      creator: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      modifier: {
        hrupId: null,
        hrupName: "",
        hrupType: "",
        hrupImg: "",
      },
      extendAttributes: {
        columns: [
          { id: "col_1", span: 12, offset: 0, components: [] },
          { id: "col_2", span: 12, offset: 0, components: [] },
        ],
        gutter: [16, 16],
        justify: "start",
        align: "top",
        wrap: true,
        bgColor: "transparent",
        padding: 0,
        enableResponsive: false,
      },
      editAuthorityArray: [],
      viewAuthorityArray: [],
    };
    return new CustomGridContainer(obj);
  }
  return;
};

export default createFormObj;
