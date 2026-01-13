import { validateList } from "@/const/validate";
import {
  ProForm,
  ProFormRadio,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-components";
import { Form, Modal } from "antd";
import { useEffect, useRef, useState } from "react";

const EditComponetEvent = (props: any) => {
  const { allComponents, visible, onOk, onCancel, editEventData } = props;
  const [eventForm] = Form.useForm();
  const [eventType, setEventType]: any = useState(
    editEventData?.eventType || ""
  );
  const eventFormRef = useRef<any>(null);
  const [customValidateVisible, setCustomValidateVisible] = useState(false);
  const [submitData, setSubmitData] = useState({
    eventName: editEventData?.eventName || "",
    eventType: editEventData?.eventType || "",
    eventDescription: editEventData?.eventDescription || "",
    triggerRule: editEventData?.triggerRule || {},
    verificationRule: editEventData?.verificationRule || {},
  });
  const [isCompare, setIsCompare] = useState(false);
  const [triggerContent, setTriggerContent] = useState<string>("");
  const FieldTriggerEvent = () => {
    return (
      <>
        <ProForm.Group>
          <ProFormSelect
            colProps={{ md: 12, xl: 12 }}
            name="triggerEvent"
            options={[
              {
                value: "listener",
                label: "值监听",
              },
              {
                value: "change",
                label: "值改变",
              },
              {
                value: "click",
                label: "点击",
              },
              {
                value: "dblclick",
                label: "双击",
              },
              {
                value: "mouseover",
                label: "鼠标移入",
              },
              {
                value: "mouseout",
                label: "鼠标移出",
              },
              {
                value: "input",
                label: "输入值",
              },
              {
                value: "blur",
                label: "失去焦点",
              },
              {
                value: "focus",
                label: "获得焦点",
              },
              {
                value: "load",
                label: "页面加载",
              },
              {
                value: "submit",
                label: "提交表单",
              },
            ]}
            label="字段触发条件"
            placeholder="请选择字段触发条件"
            initialValue={editEventData?.triggerRule?.triggerEvent || ""}
          />
          <ProFormRadio.Group
            colProps={{ md: 12, xl: 12 }}
            options={[
              {
                value: "yes",
                label: "需要",
              },
              {
                value: "no",
                label: "不需要",
              },
            ]}
            initialValue={editEventData?.triggerRule?.isCompare || "no"}
            name="isCompare"
            label="值比较"
            fieldProps={{
              onChange: (e: any) => setIsCompare(e.target.value === "yes"),
            }}
          />
        </ProForm.Group>
        {isCompare && (
          <ProForm.Group>
            <ProFormSelect
              initialValue={
                editEventData?.triggerRule?.compareConditionType || ""
              }
              colProps={{ md: 12, xl: 12 }}
              options={[
                {
                  label: "等于",
                  value: "==",
                },
                {
                  label: "不等于",
                  value: "!=",
                },
                {
                  label: "大于等于",
                  value: ">=",
                },
                {
                  label: "小于等于",
                  value: "<=",
                },
                {
                  label: "大于",
                  value: ">",
                },
                {
                  label: "小于",
                  value: "<",
                },
                {
                  label: "对象值包含比较值",
                  value: "includes",
                },
                {
                  label: "比较值包含对象值",
                  value: "!includes",
                },
              ]}
              name="compareConditionType"
              label="比较条件"
            />
            <ProFormRadio.Group
              colProps={{ md: 12, xl: 12 }}
              options={[
                {
                  value: "string",
                  label: "常量",
                },
                {
                  value: "number",
                  label: "变量",
                },
              ]}
              name="compareValueType"
              label="比较值类型"
            />
          </ProForm.Group>
        )}
        <ProForm.Group>
          <ProFormRadio.Group
            options={[
              {
                value: "show",
                label: "显示",
              },
              {
                value: "hide",
                label: "隐藏",
              },
              {
                value: "empty",
                label: "置空",
              },
              {
                value: "attributeMapping",
                label: "属性映射",
              },
            ]}
            name="triggerContent"
            label="触发内容"
            fieldProps={{
              onChange: (e: any) => setTriggerContent(e.target.value),
            }}
          />
        </ProForm.Group>
        <ProForm.Group>
          <ProFormSelect
            colProps={{ md: 24, xl: 24 }}
            options={allComponents.map((item: any) => ({
              value: item.componentId,
              label: item.componentLabel,
            }))}
            label="目标组件"
            placeholder="请选择组件"
            name="targetFieldsOrComponents"
          />
        </ProForm.Group>
        <ProForm.Group>
          <ProFormTextArea
            label="目标属性值"
            placeholder="请输入目标属性值"
            name="targetFieldsOrComponentsValue"
          />
        </ProForm.Group>
        <ProForm.Group>
          {triggerContent === "attributeMapping" && (
            <ProFormSelect
              colProps={{ md: 12, xl: 12 }}
              options={[
                {
                  value: "tag",
                  label: "标签",
                },
                {
                  value: "icon",
                  label: "图标",
                },
                {
                  value: "click",
                  label: "占位符",
                },
                {
                  value: "value",
                  label: "值",
                },
                {
                  value: "style",
                  label: "样式",
                },
                {
                  value: "span",
                  label: "占位栅格",
                },
                {
                  value: "offset",
                  label: "偏移栅格",
                },
                {
                  value: "size",
                  label: "尺寸",
                },
                {
                  value: "focus",
                  label: "对象长度限制",
                },
                {
                  value: "disabled",
                  label: "是否可编辑",
                },
                {
                  value: "minRows",
                  label: "最小行数",
                },
                {
                  value: "maxRows",
                  label: "最大行数",
                },
              ]}
              label="目标操作属性"
              name="targetFieldsOrComponentsAttribute"
              placeholder="请选择目标操作属性"
            />
          )}
          <ProFormRadio.Group
            colProps={{ md: 12, xl: 12 }}
            options={[
              {
                value: "yes",
                label: "需要",
              },
              {
                value: "no",
                label: "不需要",
              },
            ]}
            label="是否需要提示"
            name="isTip"
          />
        </ProForm.Group>
      </>
    );
  };
  const FieldValidateEvent = () => {
    return (
      <>
        <ProForm.Group>
          <ProFormSelect
            initialValue={editEventData?.verificationRule?.pattern || ""}
            colProps={{ md: 12, xl: 12 }}
            options={validateList}
            onChange={(value) => {
              if (value === "custom") {
                setCustomValidateVisible(true);
              }
            }}
            name="pattern"
            label="常用校验规则"
          />
          <ProFormSelect
            initialValue={editEventData?.verificationRule?.trigger || []}
            colProps={{ md: 12, xl: 12 }}
            mode="multiple"
            options={[
              {
                value: "onChange",
                label: "值改变",
              },
              {
                value: "onBlur",
                label: "失去焦点",
              },
            ]}
            name="trigger"
            label="触发方式"
          />
        </ProForm.Group>
        <ProFormTextArea
          initialValue={editEventData?.verificationRule?.message || ""}
          colProps={{ md: 24, xl: 24 }}
          name="message"
          label="校验提示信息"
        />
        {customValidateVisible && (
          <ProForm.Group>
            <ProFormTextArea
              initialValue={editEventData?.verificationRule?.pattern || ""}
              colProps={{ md: 24, xl: 24 }}
              name="pattern"
              label="自定义校验规则"
            />
          </ProForm.Group>
        )}

        <ProForm.Group>
          <ProFormSwitch
            initialValue={editEventData?.verificationRule?.required || false}
            colProps={{ md: 12, xl: 12 }}
            name="required"
            label="是否必填"
          />
        </ProForm.Group>
      </>
    );
  };
  const EventTypeComponentMap: any = {
    fieldTriggerEvent: FieldTriggerEvent,
    fieldValidateEvent: FieldValidateEvent,
  };
  // 处理提交
  const handleSubmit = () => {
    eventFormRef.current?.validateFields().then((values: any) => {
      setEventType("");
      // 构建基础数据结构
      const payload = {
        eventName: values.eventName || "",
        eventType: values.eventType || "",
        eventDescription: values.eventDescription || "",
        triggerRule: {},
        verificationRule: {},
      };
      // 根据事件类型填充对应规则
      if (eventType === "fieldTriggerEvent") {
        payload.triggerRule = {
          triggerEvent: values.triggerEvent,
          isCompare: values.isCompare,
          compareConditionType: values.compareConditionType,
          compareValueType: values.compareValueType,
          triggerContent: values.triggerContent,
          targetFieldsOrComponents: values.targetFieldsOrComponents,
          targetAttributeValue: values.targetAttributeValue,
          targetFieldsOrComponentsAttribute:
            values.targetFieldsOrComponentsAttribute,
          isTip: values.isTip,
        };
      } else if (eventType === "fieldValidateEvent") {
        payload.verificationRule = {
          // 这里可以添加字段校验相关的属性
          pattern: values.pattern,
          validateTrigger: values.trigger,
          message: values.message,
          required: values.required,
        };
      }

      setSubmitData(payload);
      onOk(payload);
    });
  };
  useEffect(() => {
    setEventType(editEventData?.eventType || "");
  }, [editEventData]);
  return (
    <>
      <Modal
        title="添加事件"
        centered={true}
        open={visible}
        destroyOnHidden={true}
        maskClosable={false}
        onCancel={() => {
          onCancel();
        }}
        onOk={handleSubmit}
      >
        <ProForm
          form={eventForm}
          submitter={false}
          grid
          formRef={eventFormRef}
          clearOnDestroy
        >
          <ProForm.Group>
            <ProFormText
              colProps={{ md: 12, xl: 12 }}
              name="eventName"
              label="事件名称"
              placeholder="请输入事件名称"
              initialValue={editEventData?.eventName || ""}
            />
            <ProFormSelect
              name="eventType"
              colProps={{ md: 12, xl: 12 }}
              options={[
                {
                  value: "fieldTriggerEvent",
                  label: "字段触发事件",
                },
                {
                  value: "fieldValidateEvent",
                  label: "字段校验事件",
                },
              ]}
              label="事件类型"
              placeholder="请选择事件类型"
              onChange={(value) => setEventType(value)}
              initialValue={editEventData?.eventType || ""}
            />
          </ProForm.Group>
          {eventType && EventTypeComponentMap[eventType]()}
        </ProForm>
      </Modal>
    </>
  );
};
export default EditComponetEvent;
