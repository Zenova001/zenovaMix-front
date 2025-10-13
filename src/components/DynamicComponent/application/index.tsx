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
import AddressBook from "../components/Mobile/AddressBook";

import {
  Button as MobileButton,
  Checkbox as MobileCheckbox,
  CheckList as MobileCheckList,
  DatePicker as MobileDateTimePicker,
  Image as MobileImage,
  Input as MobileInput,
  Popup as MobilePopup,
  Rate as MobileRate,
  SearchBar as MobileSearchBar,
  Switch as MobileSwitch,
  TextArea as MobileTextArea,
} from "antd-mobile";
import dayjs from "dayjs";
import { useCallback, useState } from "react";
// pc端组件映射表
const componentMapPC: Record<string, any> = {
  custom_switch: ProFormSwitch,
  custom_button: Button,
  custom_image: Image,
  custom_input: (props: any) => (
    <ProFormText
      {...(props?.setting ?? props.componentSetting)}
      label={props.componentLabel}
      value={props.value}
      onChange={props.onChange}
    />
  ),
  custom_textArea: ProFormTextArea,
  custom_select: ProFormSelect,
  custom_date: ProFormDateRangePicker,
  custom_inputNumber: ProFormDigit,
  custom_checkbox: ProFormCheckbox,
  custom_radio: ProFormRadio.Group,
  custom_hrupBriefInfoAdressBook: AddressBook,
};
// 移动端组件映射表
const componentMapMobile: Record<string, any> = {
  custom_switch: (props: any) => (
    <MobileSwitch
      {...props.setting}
      disabled={props.disabled}
      checked={props.value}
      onChange={props.onChange}
    />
  ),
  custom_button: (props: any) => (
    <MobileButton {...props.setting} disabled={props.disabled} />
  ),
  custom_image: (props: any) => (
    <MobileImage
      {...props.setting}
      disabled={props.disabled}
      onChange={props.onChange}
    />
  ),
  custom_input: (props: any) => (
    <MobileInput
      {...props.setting}
      value={props.value}
      onChange={props.onChange}
      disabled={props.disabled}
    />
  ),
  custom_textArea: (props: any) => (
    <MobileTextArea
      {...props.setting}
      disabled={props.disabled}
      value={props.value}
      onChange={props.onChange}
    />
  ),
  custom_checkbox: (props: any) => (
    <MobileCheckbox
      {...props.setting}
      disabled={props.disabled}
      checked={props.value}
      onChange={props.onChange}
    />
  ),
  custom_select: (props: any) => {
    const [visible, setVisible] = useState(false);
    const [selected, setSelected] = useState(
      props?.setting?.multiple ? [...props?.value] : [props?.value]
    );
    const [searchText, setSearchText] = useState("");
    return (
      <div>
        <p
          className={
            selected.length && !props?.disabled
              ? "text-stone-700"
              : "text-[#ccc]"
          }
          onClick={() => !props.disabled && setVisible(true)}
        >
          {props?.setting?.multiple ? (
            <span>
              {selected.length
                ? props.selectOptionArray
                    .filter((item: any) => selected.includes(item?.value))
                    .map((item: any) => item?.label)
                    .join(",") || props?.placeholder
                : props?.defaultValue
                ? props.selectOptionArray
                    .filter((item: any) => item?.value === props?.defaultValue)
                    .map((item: any) => item?.label)
                : props?.placeholder}
            </span>
          ) : (
            <span>
              {selected[0]
                ? props.selectOptionArray.filter(
                    (item: any) => item?.value === selected[0]
                  )[0]?.label || props?.placeholder
                : props?.defaultValue
                ? props.selectOptionArray.filter(
                    (item: any) => item?.value === props?.defaultValue
                  )[0]?.label
                : props?.placeholder}
            </span>
          )}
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
              defaultValue={props?.defaultValue || []}
              onChange={(val: any) => {
                setSelected(val);
                setVisible(false);
                props.onChange(val);
              }}
              value={selected}
              multiple={props?.setting?.multiple}
            >
              {props.selectOptionArray.map((item: any) => (
                <MobileCheckList.Item key={item?.value} value={item?.value}>
                  {item?.label}
                </MobileCheckList.Item>
              ))}
            </MobileCheckList>
          </div>
        </MobilePopup>
      </div>
    );
  },
  custom_dateTimePicker: (props: any) => {
    const [visible, setVisible] = useState(false);
    const labelRenderer = useCallback((type: string, data: number) => {
      switch (type) {
        case "year":
          return data + "年";
        case "month":
          return data + "月";
        default:
          return data;
      }
    }, []);

    return (
      <div onClick={() => !props.disabled && setVisible(true)}>
        <MobileDateTimePicker
          visible={visible}
          renderLabel={labelRenderer}
          onClose={() => {
            setVisible(false);
          }}
          onConfirm={props.onChange}
        >
          {(value) =>
            value ? (
              dayjs(value).format("YYYY-MM-DD")
            ) : (
              <span className="text-gray-400">
                {props?.setting?.placeholder}
              </span>
            )
          }
        </MobileDateTimePicker>
      </div>
    );
  },
  custom_hrupBriefInfoAdressBook: AddressBook,
  custom_text: (props: any) => <div>{props.value}</div>,
  custom_rate: (props: any) => (
    <MobileRate
      {...props.setting}
      value={props.value}
      onChange={props.onChange}
      readOnly={props.disabled}
    />
  ),
};
const DynamicComponent = ({ type, props, disabled, value, onChange }: any) => {
  const { initialState } = useModel("@@initialState");
  const isMobile = initialState?.isMobile || false;
  const Component = isMobile ? componentMapMobile[type] : componentMapPC[type];
  if (!Component) {
    return <div>未知组件类型: {type}</div>;
  }
  return (
    <Component
      {...props}
      placeholder={props?.setting?.placeholder}
      disabled={disabled}
      value={value}
      onChange={onChange}
    />
  );
};
export default DynamicComponent;
