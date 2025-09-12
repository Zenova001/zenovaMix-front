import CustomInput from "@/plugins/form/CustomInput";
import CustomRadio from "@/plugins/form/CustomRadio";
import { v4 as uuidv4 } from "uuid";
const createFormObj = (type: string) => {
  if (type === "custom_input") {
    const obj = {
      isPreset: false,
      componentCategory: "field",
      componentId: uuidv4(),
      componentType: "custom_input",
      componentName: "输入框",
      componentLabel: "输入框",
      componentIcon: "nova-input",
      componentValue: "",
      componentEvents: [],
      componentStyles: "",
      fieldValue: "",
      createTime: new Date(),
      updateTime: new Date(),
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
    const obj = {};
    return new CustomRadio(obj);
  }
  return;
};

export default createFormObj;
