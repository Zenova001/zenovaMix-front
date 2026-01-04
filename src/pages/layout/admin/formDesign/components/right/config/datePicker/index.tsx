import AddressBook from "@/components/DynamicComponent/components/PC/AddressBook";
import disabledDateMap from "@/utils/map/dateFun";
import { ProFormDateTimePicker } from "@ant-design/pro-components";
import { useModel } from "@umijs/max";
import {
  Button,
  Collapse,
  Form,
  Input,
  List,
  Segmented,
  Select,
  Switch,
} from "antd";
import { useState } from "react";
import AddEventModal from "../components/addEventModal";
const DateConfig = (props: any) => {
  const { component, onChangeComponent, allComponents } = props;
  const { updateComponent } = useModel("form");
  const [events, setEvents] = useState(
    component.componentSetting?.events || []
  );
  // 判断事件类型
  const eventTypeMap: any = {
    fieldTriggerEvent: "字段触发事件",
    fieldValidateEvent: "字段校验事件",
  };
  const [addEventVisible, setAddEventVisible] = useState(false);
  const items = [
    {
      key: "1",
      label: "基础配置",
      children: (
        <div>
          <Form labelAlign="left" labelCol={{ span: 8 }}>
            <Form.Item label="标签名称">
              <Input
                defaultValue={component.componentLabel}
                onChange={(e) =>
                  updateComponent({
                    ...component,
                    componentLabel: e.target.value,
                  })
                }
              />
            </Form.Item>
            <Form.Item label="宽度（占比）" labelCol={{ span: 24 }}>
              <Segmented<number>
                options={[
                  { label: "1/4", value: 6 },
                  { label: "1/3", value: 8 },
                  { label: "1/2", value: 12 },
                  { label: "2/3", value: 16 },
                  { label: "3/4", value: 18 },
                  { label: "1", value: 24 },
                ]}
                block
                size="small"
                defaultValue={component.componentSetting?.span}
                onChange={(value) => {
                  updateComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      span: value,
                    },
                  });
                }}
              />
            </Form.Item>
            <Form.Item label="偏移量（占比）" labelCol={{ span: 24 }}>
              <Segmented<number>
                options={[
                  { label: "0", value: 0 },
                  { label: "1/4", value: 6 },
                  { label: "1/3", value: 8 },
                  { label: "1/2", value: 12 },
                ]}
                block
                size="small"
                defaultValue={component.componentSetting?.offset}
                onChange={(value) => {
                  updateComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      offset: value,
                    },
                  });
                }}
              />
            </Form.Item>
            <Form.Item label="默认值">
              <Input
                defaultValue={component.componentSetting?.defaultValue}
                onChange={(e) =>
                  updateComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      defaultValue: e.target.value,
                    },
                  })
                }
              />
            </Form.Item>
            <Form.Item label="多选">
              <Switch
                checked={component.componentSetting?.multiple}
                onChange={(checked) =>
                  updateComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      multiple: checked,
                      picker: checked ? "date" : "date",
                    },
                  })
                }
              />
            </Form.Item>
            <Form.Item label="选择类型">
              <Select
                defaultValue={component.componentSetting?.picker}
                options={[
                  ...(component.componentSetting?.multiple
                    ? []
                    : [{ label: "时间", value: "time" }]),
                  { label: "日", value: "date" },
                  { label: "周", value: "week" },
                  { label: "季度", value: "quarter" },
                  { label: "年", value: "year" },
                  { label: "月", value: "month" },
                ]}
                onChange={(value) =>
                  updateComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      picker: value,
                    },
                  })
                }
              />
            </Form.Item>
            <Form.Item label="展现形式">
              <Input
                defaultValue={component.componentSetting?.format}
                placeholder="例如：YYYY-MM-DD"
                onChange={(e) =>
                  updateComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      format: e.target.value,
                    },
                  })
                }
              />
            </Form.Item>
            <Form.Item label="选择范围">
              <Select
                defaultValue={component.componentSetting?.disabledDate}
                options={[
                  { label: "任意时间", value: "none" },
                  {
                    label: "当前时间之前",
                    value: "before",
                  },
                  {
                    label: "当前时间之后",
                    value: "after",
                  },
                ]}
                onChange={(value) =>
                  updateComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      disabledDate: value,
                    },
                  })
                }
              />
            </Form.Item>
            <ProFormDateTimePicker
              label="最小值"
              {...(component?.setting ?? component.componentSetting)}
              fieldProps={{
                ...(component?.setting ?? component.componentSetting),
                disabledDate:
                  disabledDateMap[component.componentSetting?.disabledDate],
                onChange: (value: any) => {
                  updateComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      minDate: value,
                    },
                  });
                },
              }}
            />
            <ProFormDateTimePicker
              label="最大值"
              {...(component?.setting ?? component.componentSetting)}
              fieldProps={{
                ...(component?.setting ?? component.componentSetting),
                disabledDate:
                  disabledDateMap[component.componentSetting?.disabledDate],
                onChange: (value: any) => {
                  updateComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      maxDate: value,
                    },
                  });
                },
              }}
            />
            <Form.Item label="尺寸">
              <Select
                defaultValue={component.componentSetting?.size}
                options={[
                  { label: "小", value: "small" },
                  { label: "默认", value: "default" },
                  { label: "大", value: "large" },
                ]}
                onChange={(value) =>
                  updateComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      size: value,
                    },
                  })
                }
              />
            </Form.Item>
            <Form.Item label="提示语">
              <Input
                defaultValue={component.componentSetting?.placeholder}
                onChange={(e) =>
                  updateComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      placeholder: e.target.value,
                    },
                  })
                }
              />
            </Form.Item>
            <Form.Item label="隐藏标签">
              <Switch
                defaultValue={!component.componentSetting?.isShowLabel}
                onChange={(checked) =>
                  updateComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      isShowLabel: !checked,
                    },
                  })
                }
              />
            </Form.Item>
            <Form.Item label="隐藏组件">
              <Switch
                defaultValue={!component.componentSetting?.isShowComponent}
                onChange={(checked) =>
                  updateComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      isShowComponent: checked,
                    },
                  })
                }
              />
            </Form.Item>
            <Form.Item label="搜索条件">
              <Switch
                defaultValue={component.componentSetting?.search}
                onChange={(checked) =>
                  updateComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      search: checked,
                    },
                  })
                }
              />
            </Form.Item>
            <AddressBook
              label="查看权限"
              labelCol={{ span: 24 }}
              defaultValue={component.viewAuthorityArray}
              onConfirm={(val: any) =>
                updateComponent({
                  ...component,
                  viewAuthorityArray: val,
                })
              }
            />
            <AddressBook
              label="编辑权限"
              labelCol={{ span: 24 }}
              defaultValue={component.editAuthorityArray}
              onConfirm={(val: any) =>
                updateComponent({
                  ...component,
                  editAuthorityArray: val,
                })
              }
            />
          </Form>
        </div>
      ),
    },
    {
      key: "2",
      label: "样式配置",
      children: (
        <div>
          <div className="flex items-center justify-between">
            <span>输入框类型</span>
            <Select
              options={[
                { label: "文本输入框", value: "text" },
                { label: "密码输入框", value: "password" },
              ]}
            />
          </div>
        </div>
      ),
    },
    {
      key: "3",
      label: "事件配置",
      children: (
        <div>
          <List
            dataSource={events}
            bordered={false}
            renderItem={(item: any, index) => (
              <List.Item
                actions={[
                  <a key="list-loadmore-edit">编辑</a>,
                  <a
                    key="list-loadmore-delete"
                    className="text-red-500"
                    onClick={() => {
                      setEvents(
                        events.filter((e: any) => e.eventId !== item.eventId)
                      );
                    }}
                  >
                    <span>删除</span>
                  </a>,
                ]}
              >
                <List.Item.Meta
                  title={item.eventName}
                  description={eventTypeMap[item.eventType]}
                />
              </List.Item>
            )}
          />
          <Button type="primary" block onClick={() => setAddEventVisible(true)}>
            添加事件
          </Button>
        </div>
      ),
    },
  ];
  return (
    <>
      <Collapse items={items} bordered={false} ghost></Collapse>
      {/* 添加事件弹窗 */}
      <AddEventModal
        visible={addEventVisible}
        onCancel={() => setAddEventVisible(false)}
        onOk={(data: any) => {
          setEvents([...events, data]);
          setAddEventVisible(false);
        }}
        allComponents={allComponents}
      />
    </>
  );
};
export default DateConfig;
