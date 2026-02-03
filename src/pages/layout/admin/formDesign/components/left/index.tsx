import Draggable from "@/components/Draggable";
import MyIcon from "@/components/MyIcon";
import defaultField from "@/const/field";
import ModuleMap from "@/const/module";
import {
  BasicComponentsList,
  ExtendedComponentsList,
  OtherComponentsList,
} from "@/plugins/form/source/list";
import HANDLE_TYPE from "@/utils/dist/action";
import {
  ModalForm,
  ProForm,
  ProFormDigit,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-components";
import { DragOverlay } from "@dnd-kit/core";
import { useModel } from "@umijs/max";
import {
  Button,
  Card,
  Col,
  Collapse,
  List,
  message,
  Modal,
  Row,
  Tabs,
  Tooltip,
} from "antd";
import {
  createContext,
  memo,
  useEffect,
  useId,
  useMemo,
  useState,
} from "react"; // 新增 memo
import { v4 as uuidv4 } from "uuid";
import "./index.less";

const { Meta } = Card;
const ReachableContext = createContext<string | null>(null);
const UnreachableContext = createContext<string | null>(null);

// 1. 抽离通用列表项组件（用 React.memo 缓存，仅 item 变化时重绘）
const ComponentItem = memo(({ item }: { item: any }) => {
  const draggableId = useId(); // 独立组件内生成 ID，避免父组件渲染重复生成
  return (
    <Draggable id={draggableId} data={item} transform={null}>
      <div className="grab-box flex cursor-grab flex-col items-center p-1 gap-1 justify-center transition-all hover:shadow-md hover:text-[#165dff] min-h-16">
        <MyIcon iconName={item.icon} size={20} color="#165dff" />
        <h1 className="text-sm">{item.label}</h1>
      </div>
    </Draggable>
  );
});

// 2. 抽离 DragOverlay 内容组件（缓存，仅 dragComponent 变化时重绘）
const DragOverlayContent = memo(({ dragComponent }: { dragComponent: any }) => {
  return (
    <div className="flex flex-col items-center cursor-grabbing p-1 gap-1 justify-center transition-all border rounded-md hover:border-[#165dff] min-h-16">
      <MyIcon
        iconName={dragComponent.current?.icon ?? ""}
        size={20}
        color="#165dff"
      />
      <h1 className="text-sm">{dragComponent.current?.label ?? ""}</h1>
    </div>
  );
});

const Left = (props: any) => {
  const [modal, contextHolder] = Modal.useModal();
  const {
    setComponentsList,
    setMobileComponentsList,
    components,
    mobileComponents,
    mobileHistory,
    pcHistory,
    formDesign,
  } = useModel("form");
  const { dragComponent } = props;
  const [selectedField, setSelectedField] = useState<any>(null);
  const [fieldDetailModal, setFieldDetailModal] = useState<boolean>(false);

  const history = formDesign === "pc" ? pcHistory : mobileHistory;
  const componentsList =
    formDesign === "pc"
      ? components.map((item: any) => ({
          label: item.componentLabel,
          value: item.componentId,
        }))
      : mobileComponents.map((item: any) => ({
          label: item.componentLabel,
          value: item.componentId,
        }));
  const {
    fields,
    addField,
    deleteField,
    updateField,
    pcFieldsMapping,
    mobileFieldsMapping,
    setPcFieldsMapping,
    setMobileFieldsMapping,
  } = useModel("field");
  const [fileType, setFileType] = useState<string>("");
  const activeHistory = useMemo(
    () => {
      const currentHistoryIndex = history?.getCurrentIndex() || 0;
      return currentHistoryIndex > 0 ? currentHistoryIndex : 0;
    },
    [history, components, mobileComponents] // 依赖具体索引值，而非 historyManager 引用
  );

  const historyList = useMemo(() => {
    return history?.getHistory() || [];
  }, [components, mobileComponents]); // 仅 history 数组变化时重新过滤

  // 4. 缓存静态 templateList（无需每次渲染重新创建）
  const templateList = useMemo(
    () => [
      {
        label: "发票模板",
        value: "invoice",
        image: require("@/assets/mode/invoice.png"),
      },
      {
        label: "出差申请单",
        value: "travel",
        image: require("@/assets/mode/travel.png"),
      },
      {
        label: "差旅报销单",
        value: "workTrip",
        image: require("@/assets/mode/workTrip.png"),
      },
    ],
    [] // 静态数据，依赖为空
  );
  useEffect(() => {
    setFileType(selectedField?.fileType || "VARCHAR");
  }, [selectedField]);
  // 5. 缓存 DragOverlay 内容（仅 dragComponent 变化时更新）
  const memoizedDragOverlayContent = useMemo(
    () => <DragOverlayContent dragComponent={dragComponent} />,
    [dragComponent]
  );

  // 6. 缓存基础组件列表渲染结果
  const BasicComponentsContent = useMemo(
    () => (
      <div className="h-full w-full overflow-hidden">
        <Row>
          {BasicComponentsList.map((item: any, index: number) => (
            // 用 item 唯一标识作为 key（优先 item.key，无则用 label+icon 组合，避免 index）
            <Col span={12} key={index}>
              <ComponentItem item={item} />
            </Col>
          ))}
          <DragOverlay dropAnimation={null}>
            {memoizedDragOverlayContent}
          </DragOverlay>
        </Row>
      </div>
    ),
    [BasicComponentsList, memoizedDragOverlayContent]
  ); // 仅列表或拖拽内容变化时重绘

  // 7. 缓存扩展组件列表渲染结果
  const ExtendedComponentsContent = useMemo(
    () => (
      <div className="h-full w-full overflow-hidden">
        <Row>
          {ExtendedComponentsList.map((item: any) => (
            <Col span={12} key={item.key || `${item.label}-${item.icon}`}>
              <ComponentItem item={item} />
            </Col>
          ))}
          <DragOverlay dropAnimation={null}>
            {memoizedDragOverlayContent}
          </DragOverlay>
        </Row>
      </div>
    ),
    [ExtendedComponentsList, memoizedDragOverlayContent]
  ); // 同上
  // 8. 缓存其他组件组件列表渲染结果
  const OtherComponentsContent = useMemo(
    () => (
      <div className="h-full w-full overflow-hidden">
        <Row>
          {OtherComponentsList.map((item: any) => (
            <Col span={12} key={item.key || `${item.label}-${item.icon}`}>
              <ComponentItem item={item} />
            </Col>
          ))}
          <DragOverlay dropAnimation={null}>
            {memoizedDragOverlayContent}
          </DragOverlay>
        </Row>
      </div>
    ),
    [memoizedDragOverlayContent, OtherComponentsList]
  ); // 同上
  // 8. 缓存 Collapse 的 items 数组（仅依赖变化时重新创建）
  const items = useMemo(
    () => [
      {
        key: "1",
        label: "基础组件",
        children: BasicComponentsContent,
      },
      {
        key: "2",
        label: "扩展组件",
        children: ExtendedComponentsContent,
      },
      {
        key: "3",
        label: "其他组件",
        children: OtherComponentsContent,
      },
    ],
    [BasicComponentsContent, ExtendedComponentsContent] // 仅子内容变化时更新
  );

  // 9. 缓存 Tabs 的 children 数组（避免父组件无关状态更新导致重绘）
  const tabsChildren = useMemo(
    () => [
      {
        key: "1",
        label: null,
        children: <Collapse items={items} defaultActiveKey={["1"]} />,
        icon: <MyIcon iconName="nova-zujian" size={14} />,
      },
      {
        key: "2",
        label: null,
        children: (
          <div className="h-full w-full">
            <List
              dataSource={fields}
              renderItem={(item: any) => (
                <List.Item
                  className="cursor-pointer hover:shadow-md w-full shadow-sm transition-all"
                  style={{ padding: "8px 12px" }}
                  onClick={() => {
                    setSelectedField(item);
                    setFieldDetailModal(true);
                  }}
                  key={item?.fieldName || item.id} // 用字段唯一标识作为 key
                >
                  <div className="w-full flex items-center justify-between">
                    {item.fieldShowName}
                    <MyIcon
                      iconName="nova-shanchu"
                      size={12}
                      className="cursor-pointer"
                      color="red"
                      onClick={(e: MouseEvent) => {
                        e.stopPropagation();
                        Modal.confirm({
                          title: "确认删除吗？",
                          content: "删除后将无法恢复",
                          okText: "确认",
                          okType: "danger",
                          onOk: async () => {
                            if (item.preset) {
                              message.error("系统字段不能删除");
                              return;
                            }
                            await deleteField(item.fieldId);
                            message.success("删除字段成功");
                          },
                        });
                      }}
                    />
                  </div>
                </List.Item>
              )}
            />
            <div className="px-2 mt-2">
              <Button
                block
                type="primary"
                onClick={() => setFieldDetailModal(true)}
              >
                添加字段
              </Button>
            </div>
            {/* 添加字段 */}
            <ModalForm
              title={selectedField ? "编辑字段" : "添加字段"}
              open={fieldDetailModal}
              onOpenChange={(open) => {
                if (!open) {
                  setSelectedField(null);
                  setFieldDetailModal(false);
                }
              }}
              modalProps={{
                destroyOnHidden: true,
              }}
              onFinish={async (values: any) => {
                const { mappingComponents, ...restValues } = values;
                if (selectedField) {
                  if (
                    fields.find(
                      (f: any) =>
                        f.fieldName === values.fieldName &&
                        f.fieldName !== selectedField.fieldName
                    )
                  ) {
                    message.error("字段名已存在");
                  }
                  // 编辑字段
                  await updateField({
                    id: selectedField.id,
                    ...restValues,
                    status: values.status ? "ENABLED" : "DISABLED",
                  });
                } else {
                  if (
                    fields.find((f: any) => f.fieldName === values.fieldName)
                  ) {
                    message.error("字段名已存在");
                  }
                  // 添加字段
                  await addField({
                    ...restValues,
                    status: values.status ? "ENABLED" : "DISABLED",
                  });
                }
                if (formDesign === "pc") {
                  setPcFieldsMapping([
                    ...pcFieldsMapping?.filter(
                      (item: any) =>
                        !values.mappingComponents.find(
                          (i: any) =>
                            values.fieldName === item?.fieldName ||
                            i.value === item.componentId
                        )
                    ),
                    ...values.mappingComponents.map((item: any) => ({
                      fieldShowName: values.fieldShowName,
                      fieldName: values.fieldName,
                      fieldType: values.fieldType,
                      componentId: item.value,
                      componentName: item?.label,
                    })),
                  ]);
                } else {
                  setMobileFieldsMapping([
                    ...mobileFieldsMapping?.filter(
                      (item: any) =>
                        !values.mappingComponents.find(
                          (i: any) =>
                            i.fieldName === item.fieldName &&
                            i.value === item.componentId
                        )
                    ),
                    ...values.mappingComponents.map((item: any) => ({
                      fieldShowName: values.fieldShowName,
                      fieldName: values.fieldName,
                      fieldType: values.fieldType,
                      componentId: item.value,
                      componentName: item?.label,
                    })),
                  ]);
                }
                setFieldDetailModal(false);
              }}
            >
              <ProForm.Group>
                <ProFormText
                  width="md"
                  name="fieldShowName"
                  label="字段显示名称"
                  placeholder="请输入字段显示名称"
                  initialValue={selectedField?.fieldShowName}
                  disabled={defaultField.includes(selectedField?.fieldName)}
                  rules={[{ required: true, message: "请输入字段显示名称" }]}
                />

                <ProFormText
                  width="md"
                  name="fieldName"
                  label="字段名"
                  placeholder="请输入字段名"
                  initialValue={selectedField?.fieldName}
                  disabled={selectedField?.fieldName}
                  rules={[{ required: true, message: "请输入字段名" }]}
                />
              </ProForm.Group>
              <ProForm.Group>
                <ProFormSelect
                  width="md"
                  name="fieldType"
                  label="字段类型"
                  placeholder="请选择字段类型"
                  initialValue={selectedField?.fieldType ?? "VARCHAR"}
                  disabled={defaultField.includes(selectedField?.fieldName)}
                  options={[
                    { label: "文本", value: "VARCHAR" },
                    { label: "长文本", value: "TEXT" },
                    { label: "JSONB", value: "JSONB" },
                    {
                      label: "整数类型",
                      value: "INT",
                    },
                    {
                      label: "长整数类型",
                      value: "BIGINT",
                    },
                    {
                      label: "小数类型",
                      value: "NUMERIC",
                    },
                    {
                      label: "Boolean类型",
                      value: "BOOLEAN",
                    },
                    {
                      label: "日期类型",
                      value: "DATE",
                    },
                    {
                      label: "金额类型",
                      value: "DECIMAL",
                    },
                  ]}
                  fieldProps={{
                    onChange: (val: string) => setFileType(val),
                  }}
                  rules={[{ required: true, message: "请选择字段类型" }]}
                />
                {fileType === "VARCHAR" && (
                  <ProFormDigit
                    label="字段长度"
                    name="length"
                    width="md"
                    min={1}
                    max={65535}
                    disabled={defaultField.includes(selectedField?.fieldName)}
                    initialValue={selectedField?.length ?? 255}
                    fieldProps={{
                      precision: 0,
                    }}
                  />
                )}
              </ProForm.Group>
              <ProFormTextArea
                label="字段描述"
                name="comment"
                initialValue={selectedField?.comment}
                disabled={defaultField.includes(selectedField?.fieldName)}
              />
              <ProFormText
                label="字段默认值"
                name="defaultValue"
                initialValue={selectedField?.defaultValue}
                disabled={defaultField.includes(selectedField?.fieldName)}
              />
              <ProForm.Group>
                <ProFormDigit
                  label="精度"
                  name="precision"
                  width="md"
                  initialValue={selectedField?.precision}
                  disabled={defaultField.includes(selectedField?.fieldName)}
                />
                <ProFormDigit
                  label="小数位数"
                  name="scale"
                  width="md"
                  initialValue={selectedField?.scale}
                  disabled={defaultField.includes(selectedField?.fieldName)}
                />
              </ProForm.Group>
              <ProFormSelect
                label="映射组件"
                width="md"
                initialValue={
                  formDesign === "pc"
                    ? pcFieldsMapping
                        ?.filter(
                          (f: any) => f.fieldName === selectedField?.fieldName
                        )
                        .map((f: any) => ({
                          label: f.componentName,
                          value: f.componentId,
                        }))
                    : mobileFieldsMapping
                        ?.filter(
                          (f: any) => f.fieldName === selectedField?.fieldName
                        )
                        .map((f: any) => ({
                          label: f.componentName,
                          value: f.componentId,
                        }))
                }
                disabled={defaultField.includes(selectedField?.fieldName)}
                options={componentsList}
                name="mappingComponents"
                fieldProps={{
                  labelInValue: true,
                  mode: "multiple",
                  maxTagCount: "responsive",
                  maxTagPlaceholder: (omittedValues) => (
                    <Tooltip
                      styles={{ root: { pointerEvents: "none" } }}
                      title={omittedValues.map(({ label }) => label).join(", ")}
                    >
                      <span>+更多</span>
                    </Tooltip>
                  ),
                }}
              />
              <ProForm.Group>
                <ProFormSwitch
                  label="是否唯一"
                  name="isUnique"
                  width="md"
                  initialValue={selectedField?.isUnique}
                  disabled={selectedField?.preset}
                />
                <ProFormSwitch
                  label="是否启用"
                  name="status"
                  width="md"
                  initialValue={
                    selectedField?.status === "ENABLED" ? true : false
                  }
                  disabled={selectedField?.preset}
                />
                <ProFormSwitch
                  label="是否自动递增"
                  name="autoIncrement"
                  width="md"
                  initialValue={selectedField?.autoIncrement}
                  disabled={selectedField?.preset}
                />
              </ProForm.Group>
            </ModalForm>
          </div>
        ),
        icon: <MyIcon iconName="nova-yewuziduanku" size={16} />,
      },
      {
        key: "3",
        label: null,
        children: (
          <div className="p-2">
            <List
              dataSource={historyList}
              renderItem={(item: any, index: number) => (
                <List.Item
                  className={`cursor-pointer `}
                  key={`history-${index}-${item.type}`} // 用索引+类型作为稳定 key
                  onClick={(e) => {
                    e.stopPropagation();
                    if (formDesign === "phone") {
                      setMobileComponentsList(
                        mobileHistory.setCurrentIndex(index)
                      );
                    } else {
                      setComponentsList(pcHistory.setCurrentIndex(index));
                    }
                  }}
                  actions={[
                    <a
                      key="list-loadmore-edit "
                      className="text-red-500"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (formDesign === "phone") {
                          mobileHistory.removeCurrentHistory(index);
                        } else {
                          pcHistory.removeCurrentHistory(index);
                        }
                      }}
                    >
                      删除
                    </a>,
                  ]}
                >
                  <div>
                    {activeHistory === index ? (
                      <MyIcon
                        iconName="nova-gouxuan"
                        size={16}
                        color="#165dff"
                      />
                    ) : (
                      <MyIcon iconName="nova-unchecked" size={16} />
                    )}
                  </div>
                  <div className="flex flex-col justify-between">
                    <span>{HANDLE_TYPE[item?.type] || "操作"}组件</span>
                    <p className="text-xs text-gray-400">{item?.time}</p>
                  </div>
                </List.Item>
              )}
            />
          </div>
        ),
        icon: <MyIcon iconName="nova-lishijilu" size={16} />,
      },
      {
        key: "4",
        label: null,
        children: (
          <ReachableContext.Provider value="Light">
            <div className="h-full w-full p-2 overflow-hidden">
              <Row gutter={[16, 16]}>
                {templateList.map((item: any) => (
                  <Col span={24} key={item.value}>
                    <Card
                      hoverable
                      cover={
                        <img
                          draggable={false}
                          alt={item.label}
                          src={item.image}
                        />
                      }
                      onClick={() => handleTemplateClick(item)}
                    >
                      <Meta title={item.label} className="text-center" />
                    </Card>
                  </Col>
                ))}
              </Row>
            </div>
            {contextHolder}
            <UnreachableContext.Provider value="Bamboo" />
          </ReachableContext.Provider>
        ),
        icon: <MyIcon iconName="nova-yingpingmoban" size={18} />,
      },
    ],
    [
      items,
      selectedField,
      historyList,
      activeHistory,
      templateList,
      contextHolder,
    ] // 仅依赖变化时重新创建 Tabs 内容
  );

  const handleTemplateClick = async (template: any) => {
    const confirmed = await modal.confirm({
      title: `确认使用${template.label}吗？`,
      content: "通过下方按钮确认使用",
    });
    if (confirmed) {
      if (formDesign === "phone") {
        setMobileComponentsList(
          ModuleMap[template.value].map((item) => ({
            ...item,
            componentId: uuidv4(),
          }))
        );
      } else {
        setComponentsList(
          ModuleMap[template.value].map((item) => ({
            ...item,
            componentId: uuidv4(),
          }))
        );
      }
    }
  };

  return (
    <div className="h-full">
      <Tabs
        tabPosition="left"
        defaultActiveKey="1"
        items={tabsChildren}
        className="overflow-hidden h-full left-tab-box"
      />
    </div>
  );
};

export default Left;
