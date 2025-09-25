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
import { useModel } from "@umijs/max";
import { Button, Image } from "antd";

import {
  Button as MobileButton,
  Checkbox as MobileCheckbox,
  CheckList as MobileCheckList,
  Image as MobileImage,
  Input as MobileInput,
  Popup as MobilePopup,
  SearchBar as MobileSearchBar,
  Switch as MobileSwitch,
  TextArea as MobileTextArea,
} from "antd-mobile";
import { useState } from "react";
// pc端组件映射表
const componentMapPC: Record<string, any> = {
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
// 移动端组件映射表
const componentMapMobile: Record<string, any> = {
  custom_switch: MobileSwitch,
  custom_button: MobileButton,
  custom_image: MobileImage,
  custom_input: MobileInput,
  custom_textArea: MobileTextArea,
  custom_checkbox: MobileCheckbox,
  custom_select: (props: any) => {
    const [visible, setVisible] = useState(false);
    const [selected, setSelected] = useState([]);
    const [searchText, setSearchText] = useState("");
    return (
      <div>
        <p
          className={selected.length ? "text-stone-700" : "text-gray-400"}
          onClick={() => setVisible(true)}
        >
          {selected.length
            ? selected.map((item: any) => item.label)
            : props?.placeholder}
        </p>
        <MobilePopup
          visible={visible}
          onMaskClick={() => {
            setVisible(false);
          }}
          destroyOnClose
        >
          <div className="p-2">
            <MobileSearchBar
              placeholder="输入过滤选项"
              value={searchText}
              onChange={(v) => {
                setSearchText(v);
              }}
            />
          </div>
          <div>
            <MobileCheckList
              defaultValue={selected ? selected : []}
              onChange={(val: any) => {
                setSelected(val);
                setVisible(false);
              }}
              value={selected}
              multiple={props?.setting?.multiple}
            >
              {props.selectOptionArray.map((item: any) => (
                <MobileCheckList.Item key={item?.value} value={item}>
                  {item?.label}
                </MobileCheckList.Item>
              ))}
            </MobileCheckList>
          </div>
        </MobilePopup>
      </div>
    );
  },
};
const DynamicComponent = ({ type, ...props }: any) => {
  const { initialState } = useModel("@@initialState");
  const isMobile = initialState?.isMobile || false;
  const Component = isMobile ? componentMapMobile[type] : componentMapPC[type];

  if (!Component) {
    return <div>未知组件类型: {type}</div>;
  }
  return <Component {...props} options={props?.selectOptionArray || []} />;
};
export default DynamicComponent;
