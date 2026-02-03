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
  Segmented,
  Select,
  Switch,
} from "antd";
import { useEffect, useState } from "react";
import AddEventModal from "../components/addEventModal";
import EditEventModal from "../components/editEventModal";
const RelationObjectConfig = (props: any) => {
  const { component, onChangeComponent, allComponents } = props;
  const { updateComponent, selectedComponent } = useModel("form");
  const [objectList, setObjectList] = useState<any>([]);
  // 关联对象信息
  const [ObjectInfo, setObjectInfo] = useState<any>({});
  // 判断事件类型
  const eventTypeMap: any = {
    fieldTriggerEvent: "字段触发事件",
    fieldValidateEvent: "字段校验事件",
  };
  const [addEventVisible, setAddEventVisible] = useState(false);
  const [editEventVisible, setEditEventVisible] = useState(false);
  // 编辑事件弹窗数据
  const [editEventData, setEditEventData] = useState<any>({});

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
  // 获取对象详情信息
  const getRelationObjectDetail = async () => {
    const res: any = await objectApi.getObjectById({
      coId: component?.componentSetting?.relationObject || "",
      body: ["CoFormView", "CustomTable"],
    });
    if (res.code === "200") {
      setObjectInfo(res?.data || {});
    }
  };
  useEffect(() => {
    getObjectList();
  }, []);
  useEffect(() => {
    if (!component?.componentSetting?.relationObject) return;
    getRelationObjectDetail();
  }, [component?.componentSetting?.relationObject]);
  const items = [
    {
      key: "1",
      label: "基础配置",
      children: (
        <div>
          <Form labelAlign="left" labelCol={{ span: 8 }}>
            <Form.Item label="标签名称">
              <Input
                defaultValue={selectedComponent?.componentLabel || ""}
                onChange={(e) => {
                  updateComponent({
                    ...selectedComponent,
                    componentLabel: e.target.value,
                  });
                }}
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
            <Form.Item label="关联对象" name="relationObject">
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
                      relationObject: value,
                    },
                  });
                }}
              />
            </Form.Item>
            <ProFormDependency name={["relationObject"]}>
              {({ relationObject }) =>
                relationObject && (
                  <Form.Item label="表单视图">
                    <Select
                      options={ObjectInfo?.coFormViewList?.map((item: any) => ({
                        label: item?.coFormViewName,
                        value: item?.id,
                      }))}
                      onChange={(value) => {
                        updateComponent({
                          ...component,
                          componentSetting: {
                            ...component.componentSetting,
                            formViewId: value,
                          },
                        });
                      }}
                    />
                  </Form.Item>
                )
              }
            </ProFormDependency>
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
export default RelationObjectConfig;
