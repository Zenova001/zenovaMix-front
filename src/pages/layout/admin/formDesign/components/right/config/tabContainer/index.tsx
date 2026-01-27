import AddressBook from "@/components/DynamicComponent/components/PC/AddressBook";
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
  Table,
} from "antd";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import AddEventModal from "../components/addEventModal";
import EditEventModal from "../components/editEventModal";
const TabContainer = (props: any) => {
  const { component, onChangeComponent, allComponents } = props;
  const { updateComponent, selectedComponent } = useModel("form");
  // 判断事件类型
  const eventTypeMap: any = {
    fieldTriggerEvent: "字段触发事件",
    fieldValidateEvent: "字段校验事件",
  };
  const [addEventVisible, setAddEventVisible] = useState(false);
  const [editEventVisible, setEditEventVisible] = useState(false);
  // 编辑事件弹窗数据
  const [editEventData, setEditEventData] = useState<any>({});
  // 新增tab页签对象
  const getNewTabItem = () => {
    const id = uuidv4();
    return {
      key: id,
      label: "新页签",
    };
  };
  const items = [
    {
      key: "1",
      label: "基础配置",
      children: (
        <div>
          <Form labelAlign="left" labelCol={{ span: 8 }}>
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
            <Form.Item label="标题" labelCol={{ span: 24 }}>
              <Input
                defaultValue={component.componentSetting?.title || ""}
                onChange={(e) => {
                  updateComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      title: e.target.value,
                    },
                  });
                }}
              />
            </Form.Item>
            <Table
              title={() => "页签"}
              bordered
              pagination={false}
              scroll={{ x: 300 }}
              columns={[
                {
                  title: "显示值",
                  dataIndex: "label",
                  minWidth: 120,
                  render: (text, record, index) => (
                    <Input
                      defaultValue={text}
                      onChange={(e) =>
                        updateComponent({
                          ...component,
                          componentSetting: {
                            ...component.componentSetting,
                            tabList: component.componentSetting?.tabList.map(
                              (item: any, i: any) =>
                                i === index
                                  ? {
                                      ...item,
                                      label: e.target.value,
                                    }
                                  : item
                            ),
                          },
                        })
                      }
                    />
                  ),
                },
                {
                  title: "键",
                  dataIndex: "key",
                  minWidth: 120,
                  render: (text, record, index) => {
                    return (
                      <Input
                        defaultValue={text}
                        onChange={(e) =>
                          updateComponent({
                            ...component,
                            componentSetting: {
                              ...component.componentSetting,
                              tabList: component.componentSetting?.tabList.map(
                                (item: any, i: any) =>
                                  i === index
                                    ? {
                                        ...item,
                                        value: e.target.value,
                                      }
                                    : item
                              ),
                            },
                          })
                        }
                      />
                    );
                  },
                },
                {
                  title: "操作",
                  dataIndex: "operation",
                  fixed: "right",
                  minWidth: 100,
                  render: (text, record, index) => {
                    return (
                      <Button
                        danger
                        size="small"
                        type="link"
                        onClick={() => {
                          updateComponent({
                            ...component,
                            componentSetting: {
                              ...component.componentSetting,
                              tabList:
                                component.componentSetting?.tabList.filter(
                                  (item: any, i: any) => i !== index
                                ),
                            },
                          });
                        }}
                      >
                        删除
                      </Button>
                    );
                  },
                },
              ]}
              dataSource={component.componentSetting?.tabList || []}
            />
            <Button
              block
              className="my-2"
              type="primary"
              onClick={() => {
                const newTabItem = getNewTabItem();

                updateComponent({
                  ...component,
                  componentSetting: {
                    ...component.componentSetting,
                    tabList: [
                      ...component.componentSetting?.tabList,
                      newTabItem,
                    ],
                    tabChildComponentList: [
                      ...component.componentSetting?.tabChildComponentList,
                      {
                        id: newTabItem.key,
                        columns: [],
                      },
                    ],
                  },
                });
              }}
            >
              添加页签
            </Button>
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
            dataSource={component?.componentEvents}
            bordered={false}
            renderItem={(item: any, index) => (
              <List.Item
                actions={[
                  <a
                    key="list-loadmore-edit"
                    onClick={() => {
                      setEditEventVisible(true);
                      setEditEventData(item);
                    }}
                  >
                    编辑
                  </a>,
                  <a
                    key="list-loadmore-delete"
                    className="text-red-500"
                    onClick={() => {
                      updateComponent({
                        ...component,
                        componentEvents: component?.componentEvents.filter(
                          (e: any) => e.eventId !== item.eventId
                        ),
                      });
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
          updateComponent({
            ...component,
            componentEvents: [...(component?.componentEvents || []), data],
          });
          setAddEventVisible(false);
        }}
        allComponents={allComponents}
      />
      {/* 编辑事件弹窗 */}
      <EditEventModal
        visible={editEventVisible}
        onCancel={() => setEditEventVisible(false)}
        editEventData={editEventData}
        onOk={(data: any) => {
          updateComponent({
            ...component,
            componentEvents: component?.componentEvents?.map((e: any) =>
              e.eventId === data.eventId ? data : e
            ),
          });
          setEditEventVisible(false);
        }}
        allComponents={allComponents}
      />
    </>
  );
};
export default TabContainer;
