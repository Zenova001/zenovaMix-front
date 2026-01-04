import AddressBook from "@/components/DynamicComponent/components/PC/AddressBook";
import { useModel } from "@umijs/max";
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
const TextareaConfig = (props: any) => {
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
            <Form.Item label="最大行数">
              <InputNumber
                defaultValue={
                  component.componentSetting?.autoSize?.maxRows || 1
                }
                style={{ width: "100%" }}
                onChange={(value) =>
                  updateComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      autoSize: {
                        ...component.componentSetting?.autoSize,
                        maxRows: value,
                      },
                    },
                  })
                }
              />
            </Form.Item>
            <Form.Item label="最小行数">
              <InputNumber
                defaultValue={
                  component.componentSetting?.autoSize?.minRows || 1
                }
                style={{ width: "100%" }}
                onChange={(value) =>
                  updateComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      autoSize: {
                        ...component.componentSetting?.autoSize,
                        minRows: value,
                      },
                    },
                  })
                }
              />
            </Form.Item>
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
            <Form.Item label="提示">
              <Input
                defaultValue={component.componentSetting?.tooltip}
                onChange={(e) =>
                  updateComponent({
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
                defaultValue={component.componentSetting?.isShowLabel}
                onChange={(checked) =>
                  updateComponent({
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
                defaultValue={!component.componentSetting?.isShowComponent}
                onChange={(checked) =>
                  updateComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      isShowComponent: !checked,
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
              value={component.viewAuthorityArray}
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
export default TextareaConfig;
