import AddressBook from "@/components/DynamicComponent/components/PC/AddressBook";
import {
  Button,
  Collapse,
  Form,
  Input,
  InputNumber,
  List,
  Segmented,
  Select,
  Switch,
} from "antd";
import { useState } from "react";
import AddEventModal from "../components/addEventModal";
const SliderConfig = (props: any) => {
  const { component, onChangeComponent, allComponents } = props;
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
                value={component.componentLabel}
                onChange={(e) =>
                  onChangeComponent({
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
                value={component.componentSetting?.span}
                onChange={(value) => {
                  onChangeComponent({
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
                value={component.componentSetting?.offset}
                onChange={(value) => {
                  onChangeComponent({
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
              <InputNumber
                value={component.componentSetting?.value}
                style={{ width: "100%" }}
                onChange={(e) =>
                  onChangeComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      value: e.target.value,
                    },
                  })
                }
              />
            </Form.Item>
            <Form.Item label="尺寸">
              <Select
                value={component.componentSetting?.size}
                options={[
                  { label: "小", value: "small" },
                  { label: "默认", value: "default" },
                  { label: "大", value: "large" },
                ]}
                onChange={(value) =>
                  onChangeComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      size: value,
                    },
                  })
                }
              />
            </Form.Item>
            <Form.Item label="提示">
              <Input
                value={component.componentSetting?.tooltip}
                onChange={(e) =>
                  onChangeComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      tooltip: e.target.value,
                    },
                  })
                }
              />
            </Form.Item>
            <Form.Item label="提示文本">
              <Input
                value={component.componentSetting?.placeholder}
                onChange={(e) =>
                  onChangeComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      placeholder: e.target.value,
                    },
                  })
                }
              />
            </Form.Item>
            <Form.Item label="最小值">
              <InputNumber
                value={component.componentSetting?.min}
                style={{ width: "100%" }}
                onChange={(value) =>
                  onChangeComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      min: value,
                    },
                  })
                }
              />
            </Form.Item>
            <Form.Item label="最大值">
              <InputNumber
                value={component.componentSetting?.max}
                style={{ width: "100%" }}
                onChange={(value) =>
                  onChangeComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      max: value,
                    },
                  })
                }
              />
            </Form.Item>
            <Form.Item label="步长">
              <InputNumber
                value={component.componentSetting?.step}
                style={{ width: "100%" }}
                onChange={(value) =>
                  onChangeComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      step: value,
                    },
                  })
                }
              />
            </Form.Item>
            <Form.Item label="刻度">
              <Switch
                value={component.componentSetting?.dots}
                onChange={(checked) =>
                  onChangeComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      dots: checked,
                    },
                  })
                }
              />
            </Form.Item>
            <Form.Item label="反向坐标">
              <Switch
                value={component.componentSetting?.reverse}
                onChange={(checked) =>
                  onChangeComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      reverse: checked,
                    },
                  })
                }
              />
            </Form.Item>
            <Form.Item label="隐藏标签">
              <Switch
                value={component.componentSetting?.isShowLabel}
                onChange={(checked) =>
                  onChangeComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      isShowLabel: checked,
                    },
                  })
                }
              />
            </Form.Item>
            <Form.Item label="隐藏组件">
              <Switch
                value={component.componentSetting?.isShowComponent}
                onChange={(checked) =>
                  onChangeComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      isShowComponent: checked,
                    },
                  })
                }
              />
            </Form.Item>
            <AddressBook
              label="查看权限"
              labelCol={{ span: 24 }}
              value={component.viewAuthorityArray}
              onConfirm={(val: any) =>
                onChangeComponent({
                  ...component,
                  viewAuthorityArray: val,
                })
              }
            />
            <AddressBook
              label="编辑权限"
              labelCol={{ span: 24 }}
              value={component.editAuthorityArray}
              onConfirm={(val: any) =>
                onChangeComponent({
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
          console.log(data);
          setEvents([...events, data]);
          setAddEventVisible(false);
        }}
        allComponents={allComponents}
      />
    </>
  );
};
export default SliderConfig;
