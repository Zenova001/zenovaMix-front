import AddressBook from "@/components/DynamicComponent/components/PC/AddressBook";
import {
  Button,
  Collapse,
  ColorPicker,
  Form,
  Input,
  InputNumber,
  List,
  Radio,
  Segmented,
  Select,
  Switch,
} from "antd";
import { useState } from "react";
import AddEventModal from "../components/addEventModal";

const QRCodeConfig = (props: any) => {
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
            <Form.Item label="二维码内容" labelCol={{ span: 10 }}>
              <Input
                value={component.componentSetting?.value}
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
            <Form.Item label="二维码纠错" labelCol={{ span: 10 }}>
              <Select
                value={component.componentSetting?.errorLevel}
                options={[
                  { label: "低", value: "L" },
                  { label: "中", value: "M" },
                  { label: "高", value: "Q" },
                  { label: "极高", value: "H" },
                ]}
                onChange={(val) =>
                  onChangeComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      errorLevel: val,
                    },
                  })
                }
              />
            </Form.Item>
            <Form.Item label="二维码类型" labelCol={{ span: 10 }}>
              <Select
                value={component.componentSetting?.type}
                options={[
                  { label: "SVG", value: "svg" },
                  { label: "Canvas", value: "canvas " },
                ]}
                onChange={(val) =>
                  onChangeComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      type: val,
                    },
                  })
                }
              />
            </Form.Item>
            <Form.Item label="二维码大小" labelCol={{ span: 10 }}>
              <InputNumber
                value={component.componentSetting?.size}
                style={{ width: "100%" }}
                onChange={(num) =>
                  onChangeComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      size: num,
                    },
                  })
                }
              />
            </Form.Item>
            <Form.Item label="二维码颜色" labelCol={{ span: 10 }}>
              <ColorPicker
                value={component.componentSetting?.color}
                onChange={(val, css) => {
                  onChangeComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      color: css,
                    },
                  });
                }}
              />
            </Form.Item>
            <Form.Item label="二维码背景" labelCol={{ span: 10 }}>
              <ColorPicker
                value={component.componentSetting?.bgColor}
                onChange={(val, css) =>
                  onChangeComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      bgColor: css,
                    },
                  })
                }
              />
            </Form.Item>
            <Form.Item label="二维码边框" labelCol={{ span: 10 }}>
              <Radio.Group
                value={component.componentSetting?.bordered}
                options={[
                  { label: "有", value: true },
                  { label: "无", value: false },
                ]}
                onChange={(e) =>
                  onChangeComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      bordered: e.target.value,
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
                      isShowLabel: checked,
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
export default QRCodeConfig;
