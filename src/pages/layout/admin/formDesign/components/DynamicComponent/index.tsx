import {
  ProFormCheckbox,
  ProFormDateRangePicker,
  ProFormDigit,
  ProFormRadio,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-components";
import { Button, Image } from "antd";
// 组件映射表
const componentMap: Record<string, any> = {
  custom_switch: ProFormSwitch,
  custom_button: Button,
  custom_image: Image,
  custom_input: ProFormText,
  custom_textArea: ProFormTextArea,
  custom_select: ProFormSelect,
  custom_date: ProFormDateRangePicker,
  custom_inputNumber: ProFormDigit,
  custom_checkbox: ProFormCheckbox,
  custom_radio: ProFormRadio.Group,
};
const DynamicComponent = ({ type, ...props }: any) => {
  const Component = componentMap[type];
  if (!Component) {
    return <div>未知组件类型: {type}</div>;
  }
  return <Component {...props} options={props?.selectOptionArray || []} />;
};
export default DynamicComponent;
