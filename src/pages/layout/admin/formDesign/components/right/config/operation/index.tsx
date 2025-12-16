import AddressBook from "@/components/DynamicComponent/components/PC/AddressBook";
import MyIcon from "@/components/MyIcon";
import { useModel } from "@umijs/max";
import {
  Button,
  Collapse,
  Drawer,
  Form,
  Input,
  List,
  Segmented,
  Select,
  Space,
  Switch,
} from "antd";
import { useState } from "react";
import AddEventModal from "../components/addEventModal";

const OperationConfig = (props: any) => {
  const { component, onChangeComponent, allComponents } = props;
  const [saveButtonVisible, setSaveButtonVisible] = useState(false);
  const { updateComponent } = useModel("form");
  const [saveButtonData, setSaveButtonData] = useState<any>({});
  const [type, setType] = useState("add");
  const [buttonForm] = Form.useForm();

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
            <Form.Item label="按钮列表" labelCol={{ span: 24 }}>
              <List
                dataSource={component.componentSetting?.operations}
                renderItem={(item: any) => (
                  <List.Item>
                    <div className="w-full flex justify-between items-center">
                      <p className="pl-2">{item?.label}</p>
                      <div className="flex items-center gap-2">
                        <MyIcon
                          iconName="nova-peizhiguanli"
                          onClick={() => {
                            setSaveButtonVisible(true);
                            setSaveButtonData(item);
                            setType("edit");
                          }}
                          size={18}
                        />
                        <MyIcon
                          iconName="nova-shanchu"
                          onClick={() => {
                            setSaveButtonVisible(true);
                          }}
                          color="red"
                          size={16}
                        />
                      </div>
                    </div>
                  </List.Item>
                )}
              />
              <Button
                type="primary"
                onClick={() => {
                  setSaveButtonVisible(true);
                  setType("add");
                }}
                block
              >
                添加按钮
              </Button>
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
                defaultValue={component.componentSetting?.isShowComponent}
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
          console.log(data);
          setEvents([...events, data]);
          setAddEventVisible(false);
        }}
        allComponents={allComponents}
      />
      {/* 新增和编辑按钮弹窗 */}
      <Drawer
        title={type === "add" ? "新增按钮" : "编辑按钮"}
        width={600}
        open={saveButtonVisible}
        destroyOnHidden
        closable={false}
        onClose={() => setSaveButtonVisible(false)}
        footer={[
          <div className="flex justify-end">
            <Space>
              <Button key="cancel" onClick={() => setSaveButtonVisible(false)}>
                取消
              </Button>
              <Button
                key="submit"
                type="primary"
                onClick={() => {
                  updateComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      operations: [
                        ...(component.componentSetting?.operations || []),
                        buttonForm.getFieldsValue(),
                      ],
                    },
                  });
                  setSaveButtonVisible(false);
                  buttonForm.resetFields();
                }}
              >
                确定
              </Button>
            </Space>
          </div>,
        ]}
      >
        <Form form={buttonForm}>
          <Form.Item label="按钮名称" name="label">
            <Input />
          </Form.Item>
          <Form.Item label="按钮类型" name="type">
            <Input />
          </Form.Item>
          <Form.Item label="按钮颜色" name="color">
            <Input />
          </Form.Item>
          <Form.Item label="按钮事件" name="event">
            <Input />
          </Form.Item>
        </Form>
      </Drawer>
    </>
  );
};
export default OperationConfig;
