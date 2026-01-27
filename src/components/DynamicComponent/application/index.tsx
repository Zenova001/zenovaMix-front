import MyIcon from "@/components/MyIcon";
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
import Editor from "../components/PC/Editor";
import Map from "../components/PC/Map";
import ObjectSelect from "../components/PC/ObjectSelect";
import TableHeader from "../components/PC/tableHeader";
import TemplateImport from "../components/PC/TemplateImport";
import CardContainer from "./components/CardContainer";
import DetailedTable from "./components/DetailedTable";
import TabContainer from "./components/TabContainer";
import "./index.less";
// pc端组件映射表
const componentMapPC: Record<string, any> = {
  custom_input: (props: any) => {
    const { isShowLabel, isShowComponent, search, ...setting } =
      props?.componentInfo.componentSetting;

    return (
      <ProFormText
        label={
          props?.componentInfo.componentSetting?.isShowLabel &&
          props.componentInfo.componentLabel
        }
        initialValue={props.componentInfo.componentValue}
        name={props.name}
        tooltip={props?.componentInfo.componentSetting?.tooltip || null}
        fieldProps={{
          ...setting,
          onChange: props.onChange,
        }}
        rules={
          props?.componentInfo?.componentEvents
            .filter((item: any) => item.eventType === "fieldValidateEvent")
            .map((item: any) => ({
              ...item.verificationRule,
              validateTrigger: item.verificationRule?.trigger || [],
              pattern: validateMap[item.verificationRule?.pattern || ""],
              message: item.verificationRule?.message || "请输入正确的格式",
            })) || []
        }
      />
    );
  },
  custom_select: (props: any) => (
    <ProFormSelect
      name={props.name}
      initialValue={props.componentInfo.componentValue}
      label={
        props?.componentInfo.componentSetting?.isShowLabel &&
        props.componentInfo.componentLabel
      }
      tooltip={props?.componentInfo.componentSetting?.tooltip || null}
      fieldProps={{
        ...props?.componentInfo.componentSetting,
        onChange: props.onChange,
        defaultValue: props.componentInfo.componentValue,
      }}
    />
  ),
  custom_datePicker: (props: any) => {
    return props.componentSetting?.multiple ? (
      <ProFormDatePicker
        name={props.name}
        label={
          props?.componentInfo.componentSetting?.isShowLabel &&
          props.componentInfo.componentLabel
        }
        initialValue={props.componentInfo.componentValue}
        tooltip={props?.componentInfo.componentSetting?.tooltip || null}
        fieldProps={{
          ...props?.componentInfo.componentSetting,
          disabledDate: disabledDateMap[props.componentSetting?.disabledDate],
          onChange: props.onChange,
          getPopupContainer: () => document.body,
        }}
      />
    ) : (
      <ProFormDateTimePicker
        name={props.name}
        label={
          props?.componentInfo.componentSetting?.isShowLabel &&
          props.componentInfo.componentLabel
        }
        tooltip={props?.componentInfo.componentSetting?.tooltip || null}
        fieldProps={{
          ...props?.componentInfo.componentSetting,
          disabledDate:
            disabledDateMap[
              props.componentInfo?.componentSetting?.disabledDate
            ],
          onChange: props.onChange,
          getPopupContainer: () => document.body,
        }}
      />
    );
  },
  custom_dateRangePicker: (props: any) => (
    <ProFormDateRangePicker
      name={props.name}
      label={
        props?.componentInfo.componentSetting?.isShowLabel &&
        props.componentInfo.componentLabel
      }
      initialValue={props.componentInfo.componentValue}
      tooltip={props?.componentInfo.componentSetting?.tooltip || null}
      fieldProps={{
        ...props?.componentInfo.componentSetting,
        onChange: props.onChange,
        getPopupContainer: () => document.body,
      }}
    />
  ),
  custom_dateTimePicker: (props: any) => (
    <ProFormTimePicker
      name={props.name}
      initialValue={props.componentInfo.componentValue}
      label={
        props?.componentInfo.componentSetting?.isShowLabel &&
        props.componentInfo.componentLabel
      }
      tooltip={props?.componentInfo.componentSetting?.tooltip || null}
      fieldProps={{
        ...props?.componentInfo.componentSetting,
        disabledDate:
          disabledDateMap[props.componentInfo?.componentSetting?.disabledDate],
        onChange: props.onChange,
        getPopupContainer: () => document.body,
      }}
    />
  ),
  custom_checkBox: (props: any) => (
    <ProFormCheckbox.Group
      name={props.name}
      label={
        props?.componentInfo.componentSetting?.isShowLabel &&
        props.componentInfo.componentLabel
      }
      initialValue={props.componentInfo.componentValue}
      tooltip={props?.componentInfo.componentSetting?.tooltip || null}
      fieldProps={{
        ...props?.componentInfo.componentSetting,
        onChange: props.onChange,
      }}
    />
  ),
  custom_radio: (props: any) => {
    const { isShowLabel, isShowComponent, search, ...setting } =
      props?.componentInfo.componentSetting;
    return (
      <ProFormRadio.Group
        label={
          props?.componentInfo?.componentSetting?.isShowLabel &&
          props.componentInfo?.componentLabel
        }
        initialValue={props.componentInfo.componentValue}
        name={props.name}
        tooltip={props?.componentInfo.componentSetting?.tooltip || null}
        fieldProps={{
          ...setting,
          onChange: props.onChange,
        }}
      />
    );
  },
  custom_addressBook: (props: any) => (
    <AddressBook
      {...props?.componentInfo?.componentSetting}
      component={props.componentInfo}
      name={props.name}
      initialValue={props.componentInfo.componentValue}
      label={
        props?.componentInfo?.componentSetting?.isShowLabel &&
        props.componentInfo?.componentLabel
      }
    />
  ),
  custom_cascader: (props: any) => (
    <ProFormCascader
      {...props?.componentInfo?.componentSetting}
      name={props.name}
      label={
        props?.componentInfo?.componentSetting?.isShowLabel &&
        props.componentInfo?.componentLabel
      }
      initialValue={props.componentInfo.componentValue}
      fieldProps={{
        ...props?.componentInfo?.componentSetting,
        onChange: props.onChange,
      }}
    />
  ),
  custom_inputPassword: (props: any) => {
    const { isShowLabel, isShowComponent, search, ...setting } =
      props?.componentInfo.componentSetting;
    return (
      <ProFormText.Password
        label={
          props?.componentInfo?.componentSetting?.isShowLabel &&
          props.componentInfo?.componentLabel
        }
        initialValue={props.componentInfo.componentValue}
        name={props.name}
        tooltip={props?.componentInfo?.componentSetting?.tooltip || null}
        fieldProps={{
          ...setting,
          onChange: props.onChange,
        }}
      />
    );
  },
  custom_inputTextarea: (props: any) => (
    <ProFormTextArea
      name={props.name}
      initialValue={props.componentInfo.componentValue}
      label={
        props?.componentInfo?.componentSetting?.isShowLabel &&
        props.componentInfo?.componentLabel
      }
      tooltip={props?.componentInfo?.componentSetting?.tooltip || null}
      fieldProps={{
        ...props?.componentInfo?.componentSetting,
        onChange: props.onChange,
      }}
    />
  ),
  custom_inputNumber: (props: any) => (
    <ProFormDigit
      name={props.name}
      initialValue={props.componentInfo.componentValue}
      label={
        props?.componentInfo?.componentSetting?.isShowLabel &&
        props.componentInfo?.componentLabel
      }
      tooltip={props?.componentInfo?.componentSetting?.tooltip || null}
      fieldProps={{
        ...props?.componentInfo?.componentSetting,

        onChange: props.onChange,
      }}
    />
  ),
  custom_inputMoney: (props: any) => {
    const { isShowLabel, isShowComponent, search, ...setting } =
      props?.componentInfo.componentSetting;
    return (
      <ProFormMoney
        name={props.name}
        initialValue={props.componentInfo.componentValue}
        label={
          props?.componentInfo?.componentSetting?.isShowLabel &&
          props.componentInfo?.componentLabel
        }
        locale={props?.componentInfo?.componentSetting?.locale}
        min={props?.componentInfo?.componentSetting?.min}
        max={props?.componentInfo?.componentSetting?.max}
        tooltip={props?.componentInfo?.componentSetting?.tooltip || null}
        fieldProps={{
          ...setting,
          onChange: props.onChange,
        }}
      />
    );
  },
  custom_rate: (props: any) => {
    const {
      isShowLabel,
      isShowComponent,
      search,
      minRows,
      isHide,
      ...setting
    } = props?.componentInfo.componentSetting;
    return (
      <ProFormRate
        name={props.name}
        initialValue={props.componentInfo.componentValue}
        label={
          props?.componentInfo?.componentSetting?.isShowLabel &&
          props.componentInfo?.componentLabel
        }
        tooltip={props?.componentInfo?.componentSetting?.tooltip || null}
        fieldProps={{
          ...setting,
          onChange: props.onChange,
        }}
      />
    );
  },
  custom_steps: (props: any) => (
    <Form.Item
      name={props.name}
      initialValue={props.componentInfo.componentValue}
      label={
        props?.componentInfo?.componentSetting?.isShowLabel &&
        props.componentInfo?.componentLabel
      }
    >
      <Steps
        {...props?.componentInfo?.componentSetting}
        value={props.value}
        onChange={props.onChange}
      />
    </Form.Item>
  ),
  custom_switch: (props: any) => (
    <ProFormSwitch
      {...props?.componentInfo?.componentSetting}
      name={props.name}
      initialValue={props.componentInfo.componentValue}
      label={
        props?.componentInfo?.componentSetting?.isShowLabel &&
        props.componentInfo?.componentLabel
      }
      disabled={props.disabled}
      fieldProps={{
        ...props?.componentInfo?.componentSetting,
      }}
    />
  ),
  custom_button: (props: any) => (
    <Form.Item
      name={props.name}
      label={
        props?.componentInfo?.componentSetting?.isShowLabel &&
        props.componentInfo?.componentLabel
      }
    >
      <Button
        {...props?.componentInfo?.componentSetting}
        disabled={props.disabled}
      >
        {props.componentInfo?.componentSetting?.label}
      </Button>
    </Form.Item>
  ),
  custom_qrcode: (props: any) => (
    <Form.Item
      name={props.name}
      initialValue={props.componentInfo.componentValue}
      label={
        props?.componentInfo?.componentSetting?.isShowLabel &&
        props.componentInfo?.componentLabel
      }
    >
      <QRCode {...props?.componentInfo?.componentSetting} />
    </Form.Item>
  ),
  custom_barcode: (props: any) => (
    <Form.Item
      name={props.name}
      initialValue={props.componentInfo.componentValue}
      label={
        props?.componentInfo?.componentSetting?.isShowLabel &&
        props.componentInfo?.componentLabel
      }
    >
      <BarcodeGenerator
        {...props?.componentInfo?.componentSetting}
        onChange={props.onChange}
      />
    </Form.Item>
  ),
  custom_detailedTable: (props: any) => (
    <Form.Item
      name={props.name}
      label={
        props?.componentInfo?.componentSetting?.isShowLabel &&
        props.componentInfo?.componentLabel
      }
      layout="vertical"
    >
      <DetailedTable componentInfo={props.componentInfo} />
    </Form.Item>
  ),
  custom_slider: (props: any) => (
    <ProFormSlider
      name={props.name}
      {...props?.componentInfo?.componentSetting}
      label={props.componentSetting?.isShowLabel && props.componentLabel}
      fieldProps={{
        ...props?.componentInfo?.componentSetting,
        onChange: props.onChange,
      }}
    />
  ),
  custom_upload: (props: any) => (
    <ProFormUploadDragger
      name={props.name}
      {...props?.componentInfo?.componentSetting}
      label={props.componentSetting?.isShowLabel && props.componentLabel}
      fieldProps={{
        ...props?.componentInfo?.componentSetting,

        onChange: props.onChange,
      }}
    />
  ),
  custom_image: Image,
  custom_tableHeader: (props: any) => (
    <Form.Item
      name={props.name}
      label={
        props?.componentInfo?.componentSetting?.isShowLabel &&
        props.componentInfo?.componentLabel
      }
      layout="vertical"
    >
      <TableHeader componentId={props?.componentId} component={props} />
    </Form.Item>
  ),
  custom_map: (props: any) => (
    <Form.Item
      name={props.name}
      label={
        props?.componentInfo?.componentSetting?.isShowLabel &&
        props.componentInfo?.componentLabel
      }
      layout="vertical"
    >
      <Map
        {...props?.componentInfo?.componentSetting}
        componentId={props?.componentId}
        component={props}
        onDragChange={props.onChange}
      />
    </Form.Item>
  ),
  custom_divider: (props: any) => (
    <Divider {...props?.componentInfo?.componentSetting}>
      {props.componentInfo?.componentSetting?.text}
    </Divider>
  ),
  custom_editor: (props: any) => (
    <Form.Item
      name={props.name}
      label={
        props?.componentInfo?.componentSetting?.isShowLabel &&
        props.componentInfo?.componentLabel
      }
      layout="vertical"
    >
      <Editor />
    </Form.Item>
  ),
  custom_templateImport: (props: any) => (
    <Form.Item
      name={props.name}
      label={
        props?.componentInfo?.componentSetting?.isShowLabel &&
        props.componentInfo?.componentLabel
      }
      layout="vertical"
    >
      <TemplateImport
        {...props?.componentInfo?.componentSetting}
        componentId={props?.componentId}
        componentInfo={props.componentInfo}
        onChange={props.onChange}
      />
    </Form.Item>
  ),
  custom_objectSelect: (props: any) => (
    <Form.Item
      name={props.name}
      label={
        props?.componentInfo?.componentSetting?.isShowLabel &&
        props.componentInfo?.componentLabel
      }
      layout="vertical"
    >
      <ObjectSelect
        dataSource={props?.componentValue}
        title={props.componentInfo?.componentLabel}
        {...props?.componentInfo?.componentSetting}
      />
    </Form.Item>
  ),
};
// 移动端组件映射表
const componentMapMobile: Record<string, any> = {
  custom_switch: (props: any) => (
    <MobileForm.Item
      name={props.name}
      label={
        props?.componentInfo?.componentSetting?.isShowLabel &&
        props.componentInfo?.componentLabel
      }
    >
      <MobileSwitch
        {...props?.componentInfo?.componentSetting}
        disabled={props.disabled}
        checked={props.value}
        onChange={props.onChange}
      />
    </MobileForm.Item>
  ),
  custom_button: (props: any) => (
    <MobileForm.Item
      name={props.name}
      label={
        props?.componentInfo?.componentSetting?.isShowLabel &&
        props.componentInfo?.componentLabel
      }
    >
      <MobileButton
        {...props?.componentInfo?.componentSetting}
        disabled={props.disabled}
      >
        {props.componentInfo?.componentSetting?.label}
      </MobileButton>
    </MobileForm.Item>
  ),
  custom_image: (props: any) => (
    <MobileImage
      {...props?.componentInfo?.componentSetting}
      disabled={props.disabled}
      onChange={props.onChange}
    />
  ),
  custom_input: (props: any) => {
    return (
      <MobileForm.Item
        name={props.name}
        label={
          props?.componentInfo?.componentSetting?.isShowLabel &&
          props.componentInfo?.componentLabel
        }
        initialValue={props?.componentInfo?.componentValue}
      >
        <MobileInput
          {...props?.componentInfo?.componentSetting}
          onChange={props.onChange}
          disabled={props.disabled}
        />
      </MobileForm.Item>
    );
  },
  custom_inputPassword: (props: any) => {
    const [visible, setVisible] = useState(false);
    return (
      <MobileForm.Item
        name={props.name}
        label={
          props?.componentInfo?.componentSetting?.isShowLabel &&
          props.componentInfo?.componentLabel
        }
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
        initialValue={props?.componentInfo?.componentValue}
      >
        <MobileInput
          {...props?.componentInfo?.componentSetting}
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
      name={props.name}
      label={
        props?.componentInfo?.componentSetting?.isShowLabel &&
        props.componentInfo?.componentLabel
      }
      initialValue={props?.componentInfo?.componentValue}
    >
      <MobileInput
        {...props?.componentInfo?.componentSetting}
        value={props.value}
        type="number"
        onChange={props.onChange}
        disabled={props.disabled}
      />
    </MobileForm.Item>
  ),
  custom_inputTextarea: (props: any) => (
    <MobileForm.Item
      name={props.name}
      label={
        props?.componentInfo?.componentSetting?.isShowLabel &&
        props.componentInfo?.componentLabel
      }
      initialValue={props?.componentInfo?.componentValue}
    >
      <MobileTextArea
        {...props?.componentInfo?.componentSetting}
        disabled={props.disabled}
        value={props.value}
        onChange={props.onChange}
      />
    </MobileForm.Item>
  ),
  custom_inputMoney: (props: any) => (
    <MobileForm.Item
      name={props.name}
      label={
        props?.componentInfo?.componentSetting?.isShowLabel &&
        props.componentInfo?.componentLabel
      }
      initialValue={props?.componentInfo?.componentValue}
    >
      <div className="flex items-center justify-center">
        <span className="text-[14px] text-[#666] mr-2">
          {moneyMap[props?.componentSetting?.locale || "zh-CN"] || "¥"}
        </span>
        <MobileInput
          {...props?.componentInfo?.componentSetting}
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
        name={props.name}
        label={
          props?.componentInfo?.componentSetting?.isShowLabel &&
          props.componentInfo?.componentLabel
        }
        initialValue={props?.componentInfo?.componentValue}
      >
        <MobileCheckbox.Group
          defaultValue={props?.componentInfo?.componentSetting.defaultValue}
          onChange={props.onChange}
          value={props.value}
        >
          <MobileList>
            {props.componentInfo?.componentSetting?.options.map((item: any) => (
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
        name={props.name}
        label={
          props?.componentInfo?.componentSetting?.isShowLabel &&
          props.componentInfo?.componentLabel
        }
        initialValue={props?.componentInfo?.componentValue}
      >
        <MobileCheckList
          defaultValue={props?.componentInfo?.componentSetting.defaultValue}
          onChange={props.onChange}
          value={props.value}
          multiple={false}
        >
          {props.componentInfo?.componentSetting?.options.map((item: any) => (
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
      props?.componentInfo?.componentSetting?.maxCount > 1
        ? [...props?.value]
        : []
    );
    const [searchText, setSearchText] = useState("");
    return (
      <MobileForm.Item
        name={props.name}
        label={
          props?.componentInfo?.componentSetting?.isShowLabel &&
          props.componentInfo?.componentLabel
        }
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
            {props?.componentInfo?.componentSetting.maxCount > 1 ? (
              <span>
                {selected.length
                  ? props.componentInfo?.componentSetting?.options
                      .filter((item: any) => selected.includes(item?.value))
                      ?.map((item: any) => item?.label)
                      .join(",") ||
                    props?.componentInfo?.componentSetting?.placeholder
                  : props?.defaultValue
                  ? props.componentInfo?.componentSetting?.options
                      .filter(
                        (item: any) => item?.value === props?.defaultValue
                      )
                      ?.map((item: any) => item?.label)
                  : props?.componentInfo?.componentSetting?.placeholder}
              </span>
            ) : (
              <span>
                {selected[0]
                  ? props.componentInfo?.componentSetting?.options.filter(
                      (item: any) => item?.value === selected[0]
                    )[0]?.label ||
                    props?.componentInfo?.componentSetting?.placeholder
                  : props?.defaultValue
                  ? props.componentInfo?.componentSetting?.options.filter(
                      (item: any) => item?.value === props?.defaultValue
                    )[0]?.label ||
                    props?.componentInfo?.componentSetting?.placeholder
                  : props?.componentInfo?.componentSetting?.placeholder}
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
                  if (
                    val.length > props?.componentInfo?.componentSetting.maxCount
                  ) {
                    val.shift();
                    setSelected(val);
                  }
                  setSelected(val);
                }}
                value={selected}
                multiple={props?.componentInfo?.componentSetting.maxCount > 1}
              >
                {props.componentInfo?.componentSetting?.options.map(
                  (item: any) => (
                    <MobileCheckList.Item key={item?.value} value={item?.value}>
                      {item?.label}
                    </MobileCheckList.Item>
                  )
                )}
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
    const precision = getPrecision(
      props?.componentInfo?.componentSetting?.picker || "second"
    );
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
        name={props.name}
        label={
          props?.componentInfo?.componentSetting?.isShowLabel &&
          props.componentInfo.componentLabel
        }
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
                props?.componentInfo?.componentSetting?.format ||
                  "YYYY-MM-DD HH:mm:ss"
              )
            ) : (
              <span className="text-gray-400">
                {props?.componentInfo?.componentSetting?.placeholder}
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
        name={props.name}
        label={
          props?.componentInfo?.componentSetting?.isShowLabel &&
          props?.componentInfo?.componentLabel
        }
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
                      props?.componentInfo?.componentSetting?.format ||
                        "YYYY-MM-DD HH:mm:ss"
                    )}
                  </span>
                ) : (
                  <span
                    className="text-gray-400"
                    onClick={() => setVisibleStart(true)}
                  >
                    {props?.componentInfo?.componentSetting?.placeholder}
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
                      props?.componentInfo?.componentSetting?.format ||
                        "YYYY-MM-DD HH:mm:ss"
                    )}
                  </span>
                ) : (
                  <span
                    className="text-gray-400"
                    onClick={() => setVisibleEnd(true)}
                  >
                    {props?.componentInfo?.componentSetting?.placeholder}
                  </span>
                )
              }
            </MobileDateTimePicker>
          </MobileGrid.Item>
        </MobileGrid>
      </MobileForm.Item>
    );
  },
  custom_tabContainer: (props: any) => (
    <TabContainer component={props.component} />
  ),
  custom_cardContainer: (props: any) => (
    <CardContainer component={props.component} />
  ),
  custom_addressBook: (props: any) => (
    <MobileForm.Item
      name={props.name}
      label={
        props?.componentInfo?.componentSetting?.isShowLabel &&
        props?.componentInfo?.componentLabel
      }
    >
      <MobileAddressBook />
    </MobileForm.Item>
  ),
  custom_text: (props: any) => <div>{props.value}</div>,
  custom_rate: (props: any) => (
    <MobileForm.Item
      name={props.name}
      label={
        props?.componentInfo?.componentSetting?.isShowLabel &&
        props?.componentInfo?.componentLabel
      }
    >
      <MobileRate
        {...props.componentInfo?.componentSetting}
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
        name={props.name}
        label={
          props?.componentInfo?.componentSetting?.isShowLabel &&
          props?.componentInfo?.componentLabel
        }
        onClick={() => setVisible(true)}
      >
        <MobileInput
          value={value}
          placeholder={props?.componentInfo?.componentSetting?.placeholder}
        />
        <MobileCascadePicker
          {...props.componentInfo?.componentSetting}
          value={value}
          visible={visible}
          onChange={props.onChange}
          onClose={() => {
            setVisible(false);
          }}
          onConfirm={(val, extend) => {
            setValue(
              val.join(props?.componentInfo?.componentSetting?.delimiter || "/")
            );
          }}
        />
      </MobileForm.Item>
    );
  },
  custom_qrcode: (props: any) => {
    return (
      <MobileForm.Item
        name={props.name}
        label={
          props?.componentInfo?.componentSetting?.isShowLabel &&
          props?.componentInfo?.componentLabel
        }
      >
        <MobileQRCode
          componentSetting={props.componentInfo?.componentSetting}
        />
      </MobileForm.Item>
    );
  },
  custom_barcode: (props: any) => (
    <MobileForm.Item
      name={props.name}
      label={
        props?.componentInfo?.componentSetting?.isShowLabel &&
        props?.componentInfo?.componentLabel
      }
    >
      <MobileBarCode
        {...props?.componentInfo?.componentSetting}
        value={props.value}
        onChange={props.onChange}
      />
    </MobileForm.Item>
  ),
  custom_detailedTable: (props: any) => (
    <MobileForm.Item
      name={props.name}
      label={
        props?.componentInfo?.componentSetting?.isShowLabel &&
        props?.componentInfo?.componentLabel
      }
    >
      <MobileDetailedTable
        componentId={props?.componentInfo?.componentId}
        componentInfo={props?.componentInfo}
        onDragChange={props.onChange}
      />
    </MobileForm.Item>
  ),
  custom_slider: (props: any) => (
    <MobileForm.Item
      name={props.name}
      label={
        props?.componentInfo?.componentSetting?.isShowLabel &&
        props?.componentInfo?.componentLabel
      }
    >
      <MobileSlider
        {...props.componentInfo?.componentSetting}
        value={props.value}
        onChange={props.onChange}
      />
    </MobileForm.Item>
  ),
  custom_steps: (props: any) => (
    <MobileForm.Item
      name={props.name}
      label={
        props?.componentInfo?.componentSetting?.isShowLabel &&
        props?.componentInfo?.componentLabel
      }
    >
      <MobileSteps {...props.componentInfo?.componentSetting}>
        {props?.componentInfo?.componentSetting?.items?.map((item: any) => (
          <MobileSteps.Step {...item} />
        ))}
      </MobileSteps>
    </MobileForm.Item>
  ),
  custom_editor: (props: any) => (
    <MobileForm.Item
      name={props.name}
      label={
        props?.componentInfo?.componentSetting?.isShowLabel &&
        props?.componentInfo?.componentLabel
      }
    >
      <Editor />
    </MobileForm.Item>
  ),
};
const ApplicationDynamicComponent = ({
  type,
  component,
  disabled,
  value,
  onChange,
  name,
  formDesign,
}: any) => {
  const Component =
    formDesign === "phone" && type
      ? componentMapMobile[type]
      : componentMapPC[type];
  if (!Component) {
    return <div>未知组件类型: {type}</div>;
  }
  return (
    <Component
      componentInfo={component}
      disabled={disabled}
      value={value}
      onChange={onChange}
      name={name}
    />
  );
};
export default ApplicationDynamicComponent;
