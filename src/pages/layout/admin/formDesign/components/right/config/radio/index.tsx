import AddressBook from "@/components/DynamicComponent/components/PC/AddressBook";
import { useModel } from "@umijs/max";
import {
  Button,
  Collapse,
  Form,
  Input,
  InputNumber,
  List,
  Radio,
  Segmented,
  Select,
  Switch,
  Table,
} from "antd";
import { useState } from "react";
import AddEventModal from "../components/addEventModal";
const RadioConfig = (props: any) => {
  const { component, onChangeComponent, allComponents } = props;
  const [dataType, setDataType] = useState("config");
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
            <Form.Item label="多选模式">
              <Radio.Group
                defaultValue={component.componentSetting?.mode}
                style={{ width: "100%" }}
                options={[
                  { label: "多选", value: "multiple" },
                  { label: "标签", value: "tag" },
                ]}
                onChange={(e) =>
                  updateComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      maxCount: e.target.value,
                    },
                  })
                }
              />
            </Form.Item>
            <Form.Item label="可选中数">
              <InputNumber
                defaultValue={component.componentSetting?.maxCount}
                style={{ width: "100%" }}
                onChange={(value) =>
                  updateComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      maxCount: value,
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
            <Form.Item label="数据类型">
              <Select
                defaultValue={component.componentSetting?.dataType}
                options={[
                  { label: "配置数据", value: "config" },
                  { label: "数据集数据", value: "dataset" },
                  { label: "接口数据", value: "api" },
                ]}
                onChange={(value) => {
                  setDataType(value);
                }}
              />
            </Form.Item>
            {dataType === "config" && (
              <>
                <Table
                  title={() => "配置选项"}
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
                                options:
                                  component.componentSetting?.options.map(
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
                      dataIndex: "value",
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
                                  options:
                                    component.componentSetting?.options.map(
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
                                  options:
                                    component.componentSetting?.options.filter(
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
                  dataSource={component.componentSetting?.options}
                />
                <Button
                  type="primary"
                  onClick={() => {
                    updateComponent({
                      ...component,
                      componentSetting: {
                        ...component.componentSetting,
                        options: [
                          ...component.componentSetting?.options,
                          {
                            label: "",
                            value: "",
                          },
                        ],
                      },
                    });
                  }}
                  style={{ marginTop: "5px" }}
                  block
                >
                  添加选项
                </Button>
              </>
            )}
            {dataType === "dataset" && (
              <Form.Item label="数据集">
                {/* <Select
                  options={component.componentSetting?.datasets.map(
                    (item: any) => ({
                      label: item.name,
                      value: item.id,
                    })
                  )}
                  onChange={(value) =>
                    onChangeComponent({
                      ...component,
                      componentSetting: {
                        ...component.componentSetting,
                        datasetId: value,
                      },
                    })
                  }
                /> */}
              </Form.Item>
            )}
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
export default RadioConfig;
