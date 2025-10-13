import {
  ProForm,
  ProFormRadio,
  ProFormSelect,
  ProFormTextArea,
} from "@ant-design/pro-components";
import { Form } from "antd";
import { useState } from "react";

const FieldTriggerEvent = (props: any) => {
  const { allComponents } = props;
  const [isCompare, setIsCompare] = useState(false);
  const [form] = Form.useForm();
  return (
    <>
      <ProForm form={form} submitter={false}>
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
          />
        </ProForm.Group>
        <ProForm.Group>
          <ProFormSelect
            colProps={{ md: 12, xl: 12 }}
            options={allComponents.map((item: any) => ({
              value: item.componentId,
              label: item.componentLabel,
            }))}
            label="目标字段或组件"
            placeholder="请选择目标字段或组件"
            name="targetFieldsOrComponents"
          />
        </ProForm.Group>
        <ProForm.Group>
          <ProFormTextArea label="目标属性值" placeholder="请输入目标属性值" />
        </ProForm.Group>
        <ProForm.Group>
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
      </ProForm>
    </>
  );
};
export default FieldTriggerEvent;
