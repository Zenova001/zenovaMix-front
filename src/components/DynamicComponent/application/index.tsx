import FormEventListener from "@/components/FormEventListener";
import MyIcon from "@/components/MyIcon";
import withMittFormComponent from "@/components/withMittFormComponent";
import { validateMap } from "@/const/validate";
import disabledDateMap from "@/utils/map/dateFun";
import moneyMap from "@/utils/map/money";
import {
  ProFormCascader,
  ProFormCheckbox,
  ProFormDatePicker,
  ProFormDateRangePicker,
  ProFormDateTimePicker,
  ProFormDigit,
  ProFormMoney,
  ProFormRadio,
  ProFormRate,
  ProFormSelect,
  ProFormSlider,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
  ProFormTimePicker,
  ProFormUploadDragger,
} from "@ant-design/pro-components";
import { Button, Divider, Form, Image, QRCode, Steps } from "antd";
import {
  CheckboxRef,
  Button as MobileButton,
  CascadePicker as MobileCascadePicker,
  Checkbox as MobileCheckbox,
  CheckList as MobileCheckList,
  DatePicker as MobileDateTimePicker,
  Form as MobileForm,
  Grid as MobileGrid,
  Image as MobileImage,
  Input as MobileInput,
  List as MobileList,
  Popup as MobilePopup,
  Rate as MobileRate,
  SearchBar as MobileSearchBar,
  Slider as MobileSlider,
  Steps as MobileSteps,
  Switch as MobileSwitch,
  TextArea as MobileTextArea,
} from "antd-mobile";
import { Precision } from "antd-mobile/es/components/date-picker/date-picker-utils";
import dayjs from "dayjs";
import { FC, PropsWithChildren, useCallback, useRef, useState } from "react";
import MobileAddressBook from "../components/Mobile/AddressBook";
import MobileBarCode from "../components/Mobile/BarCode";
import MobileDetailedTable from "../components/Mobile/DetailedTable";
import MobileQRCode from "../components/Mobile/QRCode";
import AddressBook from "../components/PC/AddressBook";
import BarcodeGenerator from "../components/PC/BarcodeGenerator";
import DetailedTable from "../components/PC/DetailedTable";
import Map from "../components/PC/Map";
import TableHeader from "../components/PC/tableHeader";
import MyEditorApplication from "./components/TemplateImport";
import "./index.less";
// 校验规则
const getVerificationRule = (array: Array<any>): any => {
  const rules = array
    ?.filter((item: any) => JSON.stringify(item?.verificationRule) !== "{}")
    .map((rule) => ({
      required: rule?.verificationRule?.required,
      message: rule?.verificationRule?.message,
      validator: (rules: any, value: any) =>
        validateMap[rule?.verificationRule?.pattern](value),
    }));
  return rules;
};
// 获取事件
const getTriggerRule = (array: Array<any>): any => {
  const rules = array
    ?.filter((item: any) => JSON.stringify(item?.triggerRule) !== "{}")
    .map((rule) => rule?.triggerRule.triggerEvent);
  return rules;
};

// pc端组件映射表
const componentMapPC: Record<string, any> = {
  custom_input: (props: any) => {
    return (
      <ProFormText
        label={props.componentSetting?.isShowLabel && props.componentLabel}
        tooltip={props.componentSetting?.tooltip}
        name={props?.componentId}
        fieldProps={{
          ...(props?.setting ?? props?.componentSetting),
          onChange: props.onChange,
          onClick: props.onClick,
          onFocus: props.onFocus,
          onBlur: props.onBlur,
          onKeyDown: props.onKeyDown,
          onKeyUp: props.onKeyUp,
          onKeyPress: props.onKeyPress,
          onSubmit: props.onSubmit,
          onMouseEnter: props.onMouseEnter,
          onMouseLeave: props.onMouseLeave,
          onInput: props.onInput,
          onDoubleClick: props.onDoubleClick,
        }}
        rules={getVerificationRule(props?.componentEvents)}
        validateTrigger={props?.componentEvents
          ?.filter(
            (item: any) => JSON.stringify(item?.verificationRule) !== "{}"
          )
          ?.map((item: any) => item?.verificationRule.trigger)}
      />
    );
  },
  custom_select: (props: any) => (
    <ProFormSelect
      {...(props?.setting ?? props.componentSetting)}
      label={props.componentSetting?.isShowLabel && props.componentLabel}
      fieldProps={{
        ...(props?.setting ?? props.componentSetting),
        onChange: props.onChange,
        onClick: props.onClick,
        onFocus: props.onFocus,
        onBlur: props.onBlur,
        onKeyDown: props.onKeyDown,
        onKeyUp: props.onKeyUp,
        onKeyPress: props.onKeyPress,
        onSubmit: props.onSubmit,
        onMouseEnter: props.onMouseEnter,
        onMouseLeave: props.onMouseLeave,
        onInput: props.onInput,
        onDoubleClick: props.onDoubleClick,
      }}
      rules={getVerificationRule(props?.componentEvents)}
      validateTrigger={props?.componentEvents
        ?.filter((item: any) => JSON.stringify(item?.verificationRule) !== "{}")
        ?.map((item: any) => item?.verificationRule.trigger)}
    />
  ),
  custom_datePicker: (props: any) => {
    return props.componentSetting?.multiple ? (
      <ProFormDatePicker
        {...(props?.setting ?? props.componentSetting)}
        label={props.componentSetting?.isShowLabel && props.componentLabel}
        fieldProps={{
          ...(props?.setting ?? props.componentSetting),
          disabledDate: disabledDateMap[props.componentSetting?.disabledDate],

          onChange: props.onChange,
          onClick: props.onClick,
          onFocus: props.onFocus,
          onBlur: props.onBlur,
          onKeyDown: props.onKeyDown,
          onKeyUp: props.onKeyUp,
          onKeyPress: props.onKeyPress,
          onSubmit: props.onSubmit,
          onMouseEnter: props.onMouseEnter,
          onMouseLeave: props.onMouseLeave,
          onInput: props.onInput,
          onDoubleClick: props.onDoubleClick,
        }}
      />
    ) : (
      <ProFormDateTimePicker
        {...(props?.setting ?? props.componentSetting)}
        label={props.componentSetting?.isShowLabel && props.componentLabel}
        fieldProps={{
          ...(props?.setting ?? props.componentSetting),
          disabledDate: disabledDateMap[props.componentSetting?.disabledDate],
          onChange: props.onChange,
        }}
      />
    );
  },
  custom_dateRangePicker: (props: any) => (
    <ProFormDateRangePicker
      {...(props?.setting ?? props.componentSetting)}
      label={props.componentSetting?.isShowLabel && props.componentLabel}
      fieldProps={{
        ...(props?.setting ?? props.componentSetting),
        onChange: props.onChange,
        onClick: props.onClick,
        onFocus: props.onFocus,
        onBlur: props.onBlur,
        onKeyDown: props.onKeyDown,
        onKeyUp: props.onKeyUp,
        onKeyPress: props.onKeyPress,
        onSubmit: props.onSubmit,
        onMouseEnter: props.onMouseEnter,
        onMouseLeave: props.onMouseLeave,
        onInput: props.onInput,
        onDoubleClick: props.onDoubleClick,
      }}
    />
  ),
  custom_dateTimePicker: (props: any) => (
    <ProFormTimePicker
      {...(props?.setting ?? props.componentSetting)}
      label={props.componentSetting?.isShowLabel && props.componentLabel}
      fieldProps={{
        ...(props?.setting ?? props.componentSetting),
        disabledDate: disabledDateMap[props.componentSetting?.disabledDate],
        onChange: props.onChange,
        onClick: props.onClick,
        onFocus: props.onFocus,
        onBlur: props.onBlur,
        onKeyDown: props.onKeyDown,
        onKeyUp: props.onKeyUp,
        onKeyPress: props.onKeyPress,
        onSubmit: props.onSubmit,
        onMouseEnter: props.onMouseEnter,
        onMouseLeave: props.onMouseLeave,
        onInput: props.onInput,
        onDoubleClick: props.onDoubleClick,
      }}
    />
  ),
  custom_checkBox: (props: any) => (
    <ProFormCheckbox.Group
      {...(props?.setting ?? props.componentSetting)}
      label={props.componentSetting?.isShowLabel && props.componentLabel}
      fieldProps={{
        ...(props?.setting ?? props.componentSetting),
        onChange: props.onChange,
        onClick: props.onClick,
        onFocus: props.onFocus,
        onBlur: props.onBlur,
        onKeyDown: props.onKeyDown,
        onKeyUp: props.onKeyUp,
        onKeyPress: props.onKeyPress,
        onSubmit: props.onSubmit,
        onMouseEnter: props.onMouseEnter,
        onMouseLeave: props.onMouseLeave,
        onInput: props.onInput,
        onDoubleClick: props.onDoubleClick,
      }}
    />
  ),
  custom_radio: (props: any) => (
    <ProFormRadio.Group
      {...(props?.setting ?? props.componentSetting)}
      label={props.componentSetting?.isShowLabel && props.componentLabel}
      fieldProps={{
        ...(props?.setting ?? props.componentSetting),
        onChange: props.onChange,
        onClick: props.onClick,
        onFocus: props.onFocus,
        onBlur: props.onBlur,
        onKeyDown: props.onKeyDown,
        onKeyUp: props.onKeyUp,
        onKeyPress: props.onKeyPress,
        onSubmit: props.onSubmit,
        onMouseEnter: props.onMouseEnter,
        onMouseLeave: props.onMouseLeave,
        onInput: props.onInput,
        onDoubleClick: props.onDoubleClick,
      }}
    />
  ),
  custom_addressBook: (props: any) => (
    <AddressBook
      {...(props?.setting ?? props.componentSetting)}
      component={props}
      label={props.componentSetting?.isShowLabel && props.componentLabel}
    />
  ),
  custom_cascader: (props: any) => (
    <ProFormCascader
      {...(props?.setting ?? props.componentSetting)}
      label={props.componentSetting?.isShowLabel && props.componentLabel}
      fieldProps={{
        ...(props?.setting ?? props.componentSetting),

        onChange: props.onChange,
      }}
    />
  ),
  custom_inputPassword: (props: any) => (
    <ProFormText.Password
      label={props.componentSetting?.isShowLabel && props.componentLabel}
      fieldProps={{
        ...(props?.setting ?? props?.componentSetting),

        onChange: props.onChange,
      }}
    />
  ),
  custom_inputTextarea: (props: any) => (
    <ProFormTextArea
      label={props.componentSetting?.isShowLabel && props.componentLabel}
      tooltip={props.componentSetting?.tooltip}
      fieldProps={{
        ...(props?.setting ?? props?.componentSetting),
        onChange: props.onChange,
      }}
      rules={getVerificationRule(props?.componentEvents)}
      validateTrigger={props?.componentEvents
        ?.filter((item: any) => JSON.stringify(item?.verificationRule) !== "{}")
        ?.map((item: any) => item?.verificationRule.trigger)}
    />
  ),
  custom_inputNumber: (props: any) => (
    <ProFormDigit
      label={props.componentSetting?.isShowLabel && props.componentLabel}
      tooltip={props.componentSetting?.tooltip}
      fieldProps={{
        ...(props?.setting ?? props?.componentSetting),

        onChange: props.onChange,
      }}
    />
  ),
  custom_inputMoney: (props: any) => (
    <ProFormMoney
      label={props.componentSetting?.isShowLabel && props.componentLabel}
      locale={props.componentSetting?.locale}
      min={props.componentSetting?.min}
      max={props.componentSetting?.max}
      tooltip={props.componentSetting?.tooltip}
      fieldProps={{
        ...(props?.setting ?? props?.componentSetting),

        onChange: props.onChange,
      }}
    />
  ),
  custom_rate: (props: any) => (
    <ProFormRate
      label={props.componentSetting?.isShowLabel && props.componentLabel}
      fieldProps={{
        ...(props?.setting ?? props?.componentSetting),

        onChange: props.onChange,
      }}
    />
  ),
  custom_steps: (props: any) => (
    <Form.Item
      name={props?.componentId}
      label={props.componentSetting?.isShowLabel && props.componentLabel}
    >
      <Steps
        {...(props?.setting ?? props?.componentSetting)}
        value={props.value}
        onChange={props.onChange}
      />
    </Form.Item>
  ),
  custom_switch: (props: any) => (
    <ProFormSwitch
      {...(props?.setting ?? props?.componentSetting)}
      label={props.componentSetting?.isShowLabel && props.componentLabel}
      disabled={props.disabled}
      fieldProps={{
        ...(props?.setting ?? props?.componentSetting),
      }}
      checked={props.value}
    />
  ),
  custom_button: (props: any) => (
    <Form.Item
      label={props.componentSetting?.isShowLabel && props.componentLabel}
    >
      <Button
        {...(props?.setting ?? props?.componentSetting)}
        disabled={props.disabled}
        onClick={props.onClick}
        onFocus={props.onFocus}
        onBlur={props.onBlur}
        onKeyDown={props.onKeyDown}
        onKeyUp={props.onKeyUp}
        onSubmit={props.onSubmit}
        onMouseEnter={props.onMouseEnter}
        onMouseLeave={props.onMouseLeave}
        onInput={props.onInput}
        onDoubleClick={props.onDoubleClick}
      >
        {props.componentSetting?.label}
      </Button>
    </Form.Item>
  ),
  custom_qrcode: (props: any) => (
    <Form.Item
      label={props.componentSetting?.isShowLabel && props.componentLabel}
    >
      <QRCode
        {...(props?.setting ?? props?.componentSetting)}
        value={props.value}
      />
    </Form.Item>
  ),
  custom_barcode: (props: any) => (
    <Form.Item
      label={props.componentSetting?.isShowLabel && props.componentLabel}
    >
      <BarcodeGenerator
        {...(props?.setting ?? props?.componentSetting)}
        value={props.value}
        onChange={props.onChange}
      />
    </Form.Item>
  ),
  custom_detailedTable: (props: any) => (
    <Form.Item
      name={props?.componentId}
      label={props?.componentSetting?.isShowLabel && props.componentLabel}
      layout="vertical"
    >
      <DetailedTable
        componentId={props?.componentId}
        component={props}
        onChange={props.onChange}
      />
    </Form.Item>
  ),
  custom_slider: (props: any) => (
    <ProFormSlider
      {...(props?.setting ?? props?.componentSetting)}
      label={props.componentSetting?.isShowLabel && props.componentLabel}
      fieldProps={{
        ...(props?.setting ?? props?.componentSetting),

        onChange: props.onChange,
      }}
    />
  ),
  custom_upload: (props: any) => (
    <ProFormUploadDragger
      {...(props?.setting ?? props?.componentSetting)}
      label={props.componentSetting?.isShowLabel && props.componentLabel}
      fieldProps={{
        ...(props?.setting ?? props?.componentSetting),

        onChange: props.onChange,
      }}
    />
  ),
  custom_image: Image,
  custom_tableHeader: (props: any) => (
    <Form.Item
      name={props?.componentId}
      label={props?.componentSetting?.isShowLabel && props.componentLabel}
      layout="vertical"
    >
      <TableHeader componentId={props?.componentId} component={props} />
    </Form.Item>
  ),
  custom_map: (props: any) => (
    <Form.Item
      name={props?.componentId}
      label={props?.componentSetting?.isShowLabel && props.componentLabel}
      layout="vertical"
    >
      <Map
        {...(props?.setting ?? props?.componentSetting)}
        componentId={props?.componentId}
        component={props}
        onDragChange={props.onChange}
      />
    </Form.Item>
  ),
  custom_divider: (props: any) => (
    <Divider {...(props?.setting ?? props?.componentSetting)}>
      {props.componentSetting?.text}
    </Divider>
  ),
  custom_templateImport: (props: any) => (
    <Form.Item
      name={props?.componentId}
      label={props?.componentSetting?.isShowLabel && props.componentLabel}
      layout="vertical"
    >
      <MyEditorApplication
        componentValue={props.componentValue}
        onChange={props.onChange}
      />
    </Form.Item>
  ),
};
// 移动端组件映射表
const componentMapMobile: Record<string, any> = {
  custom_switch: (props: any) => (
    <MobileForm.Item
      name={props?.componentId}
      label={props?.componentSetting?.isShowLabel && props.componentLabel}
    >
      <MobileSwitch
        {...(props?.setting ?? props?.componentSetting)}
        disabled={props.disabled}
        checked={props.value}
        onChange={props.onChange}
      />
    </MobileForm.Item>
  ),
  custom_button: (props: any) => (
    <MobileForm.Item
      name={props?.componentId}
      label={props?.componentSetting?.isShowLabel && props.componentLabel}
    >
      <MobileButton
        {...(props?.setting ?? props?.componentSetting)}
        disabled={props.disabled}
      >
        {props.componentSetting?.label}
      </MobileButton>
    </MobileForm.Item>
  ),
  custom_image: (props: any) => (
    <MobileImage
      {...(props?.setting ?? props?.componentSetting)}
      disabled={props.disabled}
      onChange={props.onChange}
    />
  ),
  custom_input: (props: any) => (
    <MobileForm.Item
      name={props?.componentId}
      label={props?.componentSetting?.isShowLabel && props.componentLabel}
    >
      <MobileInput
        {...(props?.setting ?? props?.componentSetting)}
        value={props.value}
        onChange={props.onChange}
        disabled={props.disabled}
      />
    </MobileForm.Item>
  ),
  custom_inputPassword: (props: any) => {
    const [visible, setVisible] = useState(false);
    return (
      <MobileForm.Item
        name={props?.componentId}
        label={props?.componentSetting?.isShowLabel && props.componentLabel}
        extra={
          <div className="flex items-center justify-center">
            {!visible ? (
              <MyIcon
                iconName="nova-yincang"
                onClick={() => setVisible(true)}
              />
            ) : (
              <MyIcon
                iconName="nova-xianshi_huaban"
                onClick={() => setVisible(false)}
              />
            )}
          </div>
        }
      >
        <MobileInput
          {...(props?.setting ?? props?.componentSetting)}
          value={props.value}
          type={visible ? "text" : "password"}
          onChange={props.onChange}
          disabled={props.disabled}
        />
      </MobileForm.Item>
    );
  },
  custom_inputNumber: (props: any) => (
    <MobileForm.Item
      name={props?.componentId}
      label={props?.componentSetting?.isShowLabel && props.componentLabel}
    >
      <MobileInput
        {...(props?.setting ?? props?.componentSetting)}
        value={props.value}
        type="number"
        onChange={props.onChange}
        disabled={props.disabled}
      />
    </MobileForm.Item>
  ),
  custom_inputTextarea: (props: any) => (
    <MobileForm.Item
      name={props?.componentId}
      label={props?.componentSetting?.isShowLabel && props.componentLabel}
    >
      <MobileTextArea
        {...(props?.setting ?? props?.componentSetting)}
        disabled={props.disabled}
        value={props.value}
        onChange={props.onChange}
      />
    </MobileForm.Item>
  ),
  custom_inputMoney: (props: any) => (
    <MobileForm.Item
      name={props?.componentId}
      label={props?.componentSetting?.isShowLabel && props.componentLabel}
    >
      <div className="flex items-center justify-center">
        <span className="text-[14px] text-[#666] mr-2">
          {moneyMap[props?.componentSetting?.locale || "zh-CN"] || "¥"}
        </span>
        <MobileInput
          {...(props?.setting ?? props?.componentSetting)}
          value={props.value}
          type="number"
          onChange={props.onChange}
          disabled={props.disabled}
        />
      </div>
    </MobileForm.Item>
  ),
  custom_checkBox: (props: any) => {
    const ListItemWithCheckbox: FC<
      PropsWithChildren<{
        item: object;
      }>
    > = (props: any) => {
      const checkboxRef = useRef<CheckboxRef>(null);
      return (
        <MobileList.Item
          prefix={
            <div onClick={(e) => e.stopPropagation()}>
              <MobileCheckbox value={props.item.value} ref={checkboxRef} />
            </div>
          }
          onClick={() => {
            checkboxRef.current?.toggle();
          }}
          arrow={false}
        >
          {props.item.label}
        </MobileList.Item>
      );
    };

    return (
      <MobileForm.Item
        name={props?.componentId}
        label={props?.componentSetting?.isShowLabel && props.componentLabel}
      >
        <MobileCheckbox.Group
          defaultValue={props?.componentSetting.defaultValue}
          onChange={props.onChange}
          value={props.value}
        >
          <MobileList>
            {props.componentSetting?.options.map((item: any) => (
              <ListItemWithCheckbox key={item?.value} item={item} />
            ))}
          </MobileList>
        </MobileCheckbox.Group>
      </MobileForm.Item>
    );
  },
  custom_radio: (props: any) => {
    return (
      <MobileForm.Item
        name={props?.componentId}
        label={props?.componentSetting?.isShowLabel && props.componentLabel}
      >
        <MobileCheckList
          defaultValue={props?.componentSetting.defaultValue}
          onChange={props.onChange}
          value={props.value}
          multiple={false}
        >
          {props.componentSetting?.options.map((item: any) => (
            <MobileCheckList.Item key={item?.value} value={item?.value}>
              {item?.label}
            </MobileCheckList.Item>
          ))}
        </MobileCheckList>
      </MobileForm.Item>
    );
  },
  custom_select: (props: any) => {
    const [visible, setVisible] = useState(false);
    const [selected, setSelected] = useState(
      props?.componentSetting.maxCount > 1 ? [...props?.value] : []
    );
    const [searchText, setSearchText] = useState("");
    return (
      <MobileForm.Item
        name={props?.componentId}
        label={props?.componentSetting?.isShowLabel && props.componentLabel}
      >
        <div>
          <p
            className={
              selected.length && !props?.disabled
                ? "text-stone-700"
                : "text-[#ccc]"
            }
            onClick={() => !props.disabled && setVisible(true)}
          >
            {props?.componentSetting.maxCount > 1 ? (
              <span>
                {selected.length
                  ? props.componentSetting?.options
                      .filter((item: any) => selected.includes(item?.value))
                      ?.map((item: any) => item?.label)
                      .join(",") || props?.componentSetting?.placeholder
                  : props?.defaultValue
                  ? props.componentSetting?.options
                      .filter(
                        (item: any) => item?.value === props?.defaultValue
                      )
                      ?.map((item: any) => item?.label)
                  : props?.componentSetting?.placeholder}
              </span>
            ) : (
              <span>
                {selected[0]
                  ? props.componentSetting?.options.filter(
                      (item: any) => item?.value === selected[0]
                    )[0]?.label || props?.componentSetting?.placeholder
                  : props?.defaultValue
                  ? props.componentSetting?.options.filter(
                      (item: any) => item?.value === props?.defaultValue
                    )[0]?.label || props?.componentSetting?.placeholder
                  : props?.componentSetting?.placeholder}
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
                onChange={(val: any) => {
                  if (val.length > props?.componentSetting.maxCount) {
                    val.shift();
                    setSelected(val);
                  }
                  setSelected(val);
                }}
                value={selected}
                multiple={props?.componentSetting.maxCount > 1}
              >
                {props.componentSetting?.options.map((item: any) => (
                  <MobileCheckList.Item key={item?.value} value={item?.value}>
                    {item?.label}
                  </MobileCheckList.Item>
                ))}
              </MobileCheckList>
            </div>
          </MobilePopup>
        </div>
      </MobileForm.Item>
    );
  },
  custom_datePicker: (props: any) => {
    const [visible, setVisible] = useState(false);
    // 确定日期选择器精度
    const getPrecision = (picker: string) => {
      switch (picker) {
        case "time":
          return "second";
        case "date":
          return "second";
        default:
          return picker;
      }
    };
    const precision = getPrecision(props?.componentSetting?.picker || "second");
    const labelRenderer = useCallback((type: string, data: number) => {
      switch (type) {
        case "year":
          return data + "年";
        case "month":
          return data + "月";
        case "week":
          return data + "周";
        case "quarter":
          return data + "季度";
        case "day":
          return data + "日";
        default:
          return data;
      }
    }, []);

    return (
      <MobileForm.Item
        name={props?.componentId}
        label={props?.componentSetting?.isShowLabel && props.componentLabel}
        onClick={() => setVisible(true)}
      >
        <MobileDateTimePicker
          visible={visible}
          renderLabel={labelRenderer}
          precision={precision as Precision}
          onClose={() => setVisible(false)}
          onConfirm={props.onChange}
        >
          {(value) =>
            value ? (
              dayjs(value).format(
                props?.componentSetting?.format || "YYYY-MM-DD HH:mm:ss"
              )
            ) : (
              <span className="text-gray-400">
                {props?.componentSetting?.placeholder}
              </span>
            )
          }
        </MobileDateTimePicker>
      </MobileForm.Item>
    );
  },
  custom_dateRangePicker: (props: any) => {
    const [visibleStart, setVisibleStart] = useState(false);
    const [visibleEnd, setVisibleEnd] = useState(false);
    const labelRenderer = useCallback((type: string, data: number) => {
      switch (type) {
        case "year":
          return data + "年";
        case "month":
          return data + "月";
        case "week":
          return data + "周";
        case "quarter":
          return data + "季度";
        case "day":
          return data + "日";
        default:
          return data;
      }
    }, []);
    return (
      <MobileForm.Item
        name={props?.componentId}
        label={props?.componentSetting?.isShowLabel && props.componentLabel}
      >
        <MobileGrid gap={8} columns={5}>
          <MobileGrid.Item span={2}>
            <MobileDateTimePicker
              visible={visibleStart}
              onClose={() => setVisibleStart(false)}
              onConfirm={props.onChange}
              renderLabel={labelRenderer}
            >
              {(value) =>
                value ? (
                  <span
                    className="text-black"
                    onClick={() => setVisibleStart(true)}
                  >
                    {dayjs(value).format(
                      props?.componentSetting?.format || "YYYY-MM-DD HH:mm:ss"
                    )}
                  </span>
                ) : (
                  <span
                    className="text-gray-400"
                    onClick={() => setVisibleStart(true)}
                  >
                    {props?.componentSetting?.placeholder}
                  </span>
                )
              }
            </MobileDateTimePicker>
          </MobileGrid.Item>
          <MobileGrid.Item span={1}>→</MobileGrid.Item>
          <MobileGrid.Item span={2}>
            <MobileDateTimePicker
              visible={visibleEnd}
              onClose={() => setVisibleEnd(false)}
              onConfirm={props.onChange}
              renderLabel={labelRenderer}
            >
              {(value) =>
                value ? (
                  <span
                    className="text-black"
                    onClick={() => setVisibleEnd(true)}
                  >
                    {dayjs(value).format(
                      props?.componentSetting?.format || "YYYY-MM-DD HH:mm:ss"
                    )}
                  </span>
                ) : (
                  <span
                    className="text-gray-400"
                    onClick={() => setVisibleEnd(true)}
                  >
                    {props?.componentSetting?.placeholder}
                  </span>
                )
              }
            </MobileDateTimePicker>
          </MobileGrid.Item>
        </MobileGrid>
      </MobileForm.Item>
    );
  },
  custom_addressBook: (props: any) => (
    <MobileForm.Item
      name={props?.componentId}
      label={props?.componentSetting?.isShowLabel && props.componentLabel}
    >
      <MobileAddressBook />
    </MobileForm.Item>
  ),
  custom_text: (props: any) => <div>{props.value}</div>,
  custom_rate: (props: any) => (
    <MobileForm.Item
      name={props?.componentId}
      label={props?.componentSetting?.isShowLabel && props.componentLabel}
    >
      <MobileRate
        {...props.componentSetting}
        value={props.value}
        onChange={props.onChange}
        readOnly={props.disabled}
      />
    </MobileForm.Item>
  ),
  custom_cascader: (props: any) => {
    const [visible, setVisible] = useState(false);
    const [value, setValue] = useState(props.value);
    return (
      <MobileForm.Item
        label={props?.componentSetting?.isShowLabel && props.componentLabel}
        onClick={() => setVisible(true)}
      >
        <MobileInput
          value={value}
          placeholder={props?.componentSetting?.placeholder}
        />
        <MobileCascadePicker
          {...props.componentSetting}
          value={value}
          visible={visible}
          onChange={props.onChange}
          onClose={() => {
            setVisible(false);
          }}
          onConfirm={(val, extend) => {
            setValue(val.join(props?.componentSetting?.delimiter || "/"));
          }}
        />
      </MobileForm.Item>
    );
  },
  custom_qrcode: (props: any) => {
    return (
      <MobileForm.Item
        name={props?.componentId}
        label={props?.componentSetting?.isShowLabel && props.componentLabel}
      >
        <MobileQRCode componentSetting={props.componentSetting} />
      </MobileForm.Item>
    );
  },
  custom_barcode: (props: any) => (
    <MobileForm.Item
      name={props?.componentId}
      label={props.componentSetting?.isShowLabel && props.componentLabel}
    >
      <MobileBarCode
        {...(props?.setting ?? props?.componentSetting)}
        value={props.value}
        onChange={props.onChange}
      />
    </MobileForm.Item>
  ),
  custom_detailedTable: (props: any) => (
    <MobileForm.Item
      name={props?.componentId}
      label={props?.componentSetting?.isShowLabel && props.componentLabel}
    >
      <MobileDetailedTable
        componentId={props?.componentId}
        component={props}
        onDragChange={props.onChange}
      />
    </MobileForm.Item>
  ),
  custom_slider: (props: any) => (
    <MobileForm.Item
      name={props?.componentId}
      label={props?.componentSetting?.isShowLabel && props.componentLabel}
    >
      <MobileSlider
        {...props.componentSetting}
        value={props.value}
        onChange={props.onChange}
      />
    </MobileForm.Item>
  ),
  custom_steps: (props: any) => (
    <MobileForm.Item
      name={props?.componentId}
      label={props?.componentSetting?.isShowLabel && props.componentLabel}
    >
      <MobileSteps {...props.componentSetting}>
        {props?.componentSetting?.items?.map((item: any) => (
          <MobileSteps.Step {...item} />
        ))}
      </MobileSteps>
    </MobileForm.Item>
  ),
};
const DynamicComponent = ({
  type,
  props,
  disabled,
  formDesign,
  component,
  event,
}: any) => {
  const Component =
    formDesign === "phone"
      ? withMittFormComponent(componentMapMobile[type])
      : withMittFormComponent(componentMapPC[type]);
  if (!Component) {
    return <div>未知组件类型: {type}</div>;
  }
  return (
    <div
      className={`${formDesign === "phone" ? "" : "p-2"} pointer-events-auto`}
    >
      <FormEventListener
        triggerContent={props?.componentEvents?.filter(
          (item: any) => JSON.stringify(item?.triggerRule) !== "{}"
        )}
      >
        <Component
          componentInfo={component}
          {...props}
          {...event}
          disabled={disabled}
          eventKey={props?.componentId}
        />
      </FormEventListener>
    </div>
  );
};
export default DynamicComponent;
