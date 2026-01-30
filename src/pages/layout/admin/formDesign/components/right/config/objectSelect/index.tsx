import objectApi from "@/api/methods/object";
import AddressBook from "@/components/DynamicComponent/components/PC/AddressBook";
import { ProFormDependency } from "@ant-design/pro-components";
import { useModel } from "@umijs/max";
import {
  Button,
  Collapse,
  Form,
  Input,
  List,
  Radio,
  Segmented,
  Select,
  Switch,
} from "antd";
import { useEffect, useState } from "react";
import AddEventModal from "../components/addEventModal";

const ObjectSelectConfig = (props: any) => {
  const { component, onChangeComponent, allComponents } = props;
  const { updateComponent } = useModel("form");
  const [events, setEvents] = useState(component?.componentEvents || []);
  const [objectList, setObjectList] = useState([]);
  const [allFields, setAllFields] = useState([]);
  // 判断事件类型
  const eventTypeMap: any = {
    fieldTriggerEvent: "字段触发事件",
    fieldValidateEvent: "字段校验事件",
  };
  useEffect(() => {
    setEvents(component?.componentEvents || []);
  }, [component]);
  const [addEventVisible, setAddEventVisible] = useState(false);
  // 获取对象列表
  const getObjectList = async () => {
    const res: any = await objectApi.getObjectListToApplication({
      page: 1,
      size: 10,
      filterConditionList: [],
    });
    if (res.code === "200") {
      setObjectList(res?.data?.list ?? []);
    }
  };
  // 根据对象id获取字段信息
  const getObjectFields = async () => {
    const res: any = await objectApi.getObjectById({
      coId: component.componentSetting.fixedObjectId,
      body: ["CoFormView", "CustomTable"],
    });
    if (res.code === "200") {
      setAllFields(res?.data?.customTable?.ctFieldList ?? []);
    }
  };
  useEffect(() => {
    if (!component.componentSetting.fixedObjectId) {
      return;
    }
    getObjectFields();
  }, [component.componentSetting.fixedObjectId]);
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
            <Form.Item
              label="实例选择来源"
              name="type"
              initialValue={component.componentSetting?.type}
            >
              <Radio.Group
                defaultValue={component.componentSetting?.type}
                onChange={(e) => {
                  updateComponent({
                    ...component,
                    componentSetting: {
                      ...component.componentSetting,
                      type: e.target.value,
                    },
                  });
                }}
              >
                <Radio value="single">单个对象</Radio>
                <Radio value="multiple">多个对象</Radio>
              </Radio.Group>
            </Form.Item>
            <ProFormDependency name={["type"]}>
              {({ type }) =>
                type === "single" ? (
                  <Form.Item label="选择对象" name="fixedObjectId">
                    <Select
                      options={objectList.map((item: any) => ({
                        label: item.objectName,
                        value: item.id,
                      }))}
                      onChange={(value) => {
                        updateComponent({
                          ...component,
                          componentSetting: {
                            ...component.componentSetting,
                            fixedObjectId: value,
                            showFields: [],
                          },
                        });
                      }}
                    />
                  </Form.Item>
                ) : null
              }
            </ProFormDependency>
            <ProFormDependency name={["fixedObjectId", "type"]}>
              {({ fixedObjectId, type }) =>
                fixedObjectId && type === "single" ? (
                  <Form.Item
                    label="选择实例展示字段"
                    initialValue={component.componentSetting?.showFields}
                  >
                    <Select
                      mode="multiple"
                      options={allFields.map((item: any) => ({
                        label: item.fieldShowName,
                        value: item.fieldName,
                      }))}
                      defaultValue={component.componentSetting?.showFields}
                      onChange={(value) => {
                        updateComponent({
                          ...component,
                          componentSetting: {
                            ...component.componentSetting,
                            showFields: value,
                          },
                        });
                      }}
                    />
                  </Form.Item>
                ) : null
              }
            </ProFormDependency>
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
  useEffect(() => {
    getObjectList();
  }, []);
  return (
    <>
      <Collapse items={items} bordered={false} ghost></Collapse>
      {/* 添加事件弹窗 */}
      <AddEventModal
        visible={addEventVisible}
        onCancel={() => setAddEventVisible(false)}
        onOk={(data: any) => {
          setEvents([...events, data]);
          updateComponent({
            ...component,
            componentEvents: [...(component?.componentEvents || []), data],
          });
          setAddEventVisible(false);
        }}
        allComponents={allComponents}
      />
    </>
  );
};
export default ObjectSelectConfig;
