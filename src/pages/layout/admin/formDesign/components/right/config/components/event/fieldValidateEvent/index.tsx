import {
  ProForm,
  ProFormRadio,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-components";
import { Form } from "antd";
import { useState } from "react";

/**
 * 字段校验事件配置组件
 * @description 用于配置表单字段的校验规则和校验时机
 */
const FieldValidateEvent = (props: any) => {
  const { allComponents, onValuesChange } = props;
  const [form] = Form.useForm();
  const [validateType, setValidateType] = useState<string>("required");
  const [customRegexEnabled, setCustomRegexEnabled] = useState<boolean>(false);

  /**
   * 处理表单值变化
   */
  const handleValuesChange = (changedValues: any, allValues: any) => {
    if (onValuesChange) {
      onValuesChange(allValues);
    }
  };

  return (
    <>
      <ProForm
        form={form}
        submitter={false}
        onValuesChange={handleValuesChange}
      >
        {/* 校验触发时机 */}
        <ProForm.Group>
          <ProFormSelect
            colProps={{ md: 12, xl: 12 }}
            name="validateTrigger"
            options={[
              { value: "onChange", label: "值改变时" },
              { value: "onBlur", label: "失去焦点时" },
              { value: "onSubmit", label: "提交表单时" },
              { value: "onInput", label: "输入时" },
            ]}
            label="校验触发时机"
            placeholder="请选择校验触发时机"
            rules={[{ required: true, message: "请选择校验触发时机" }]}
          />
          <ProFormRadio.Group
            colProps={{ md: 12, xl: 12 }}
            options={[
              { value: "sync", label: "同步校验" },
              { value: "async", label: "异步校验" },
            ]}
            name="validateMode"
            label="校验模式"
            initialValue="sync"
          />
        </ProForm.Group>

        {/* 校验类型 */}
        <ProForm.Group>
          <ProFormSelect
            colProps={{ md: 24, xl: 24 }}
            name="validateType"
            options={[
              { value: "required", label: "必填校验" },
              { value: "length", label: "长度校验" },
              { value: "range", label: "数值范围校验" },
              { value: "pattern", label: "正则表达式校验" },
              { value: "email", label: "邮箱格式校验" },
              { value: "phone", label: "手机号格式校验" },
              { value: "idCard", label: "身份证格式校验" },
              { value: "url", label: "URL格式校验" },
              { value: "custom", label: "自定义校验函数" },
              { value: "compare", label: "字段比较校验" },
              { value: "unique", label: "唯一性校验" },
            ]}
            label="校验类型"
            placeholder="请选择校验类型"
            fieldProps={{
              onChange: (value: string) => setValidateType(value),
            }}
            rules={[{ required: true, message: "请选择校验类型" }]}
          />
        </ProForm.Group>

        {/* 必填校验配置 */}
        {validateType === "required" && (
          <ProForm.Group>
            <ProFormText
              colProps={{ md: 24, xl: 24 }}
              name="requiredMessage"
              label="必填提示信息"
              placeholder="请输入必填提示信息，如：该字段不能为空"
              initialValue="该字段不能为空"
            />
          </ProForm.Group>
        )}

        {/* 长度校验配置 */}
        {validateType === "length" && (
          <>
            <ProForm.Group>
              <ProFormText
                colProps={{ md: 12, xl: 12 }}
                name="minLength"
                label="最小长度"
                placeholder="请输入最小长度"
                fieldProps={{ type: "number" }}
              />
              <ProFormText
                colProps={{ md: 12, xl: 12 }}
                name="maxLength"
                label="最大长度"
                placeholder="请输入最大长度"
                fieldProps={{ type: "number" }}
              />
            </ProForm.Group>
            <ProFormText
              name="lengthMessage"
              label="长度校验提示信息"
              placeholder="请输入长度校验提示信息"
              initialValue="字段长度不符合要求"
            />
          </>
        )}

        {/* 数值范围校验配置 */}
        {validateType === "range" && (
          <>
            <ProForm.Group>
              <ProFormText
                colProps={{ md: 12, xl: 12 }}
                name="minValue"
                label="最小值"
                placeholder="请输入最小值"
                fieldProps={{ type: "number" }}
              />
              <ProFormText
                colProps={{ md: 12, xl: 12 }}
                name="maxValue"
                label="最大值"
                placeholder="请输入最大值"
                fieldProps={{ type: "number" }}
              />
            </ProForm.Group>
            <ProFormText
              name="rangeMessage"
              label="范围校验提示信息"
              placeholder="请输入范围校验提示信息"
              initialValue="数值不在有效范围内"
            />
          </>
        )}

        {/* 正则表达式校验配置 */}
        {validateType === "pattern" && (
          <>
            <ProForm.Group>
              <ProFormSelect
                colProps={{ md: 12, xl: 12 }}
                name="presetPattern"
                options={[
                  { value: "custom", label: "自定义正则" },
                  { value: "^[a-zA-Z]+$", label: "仅字母" },
                  { value: "^[0-9]+$", label: "仅数字" },
                  { value: "^[a-zA-Z0-9]+$", label: "字母和数字" },
                  { value: "^[\\u4e00-\\u9fa5]+$", label: "仅中文" },
                  { value: "^\\d{6}$", label: "6位数字（如邮编）" },
                  { value: "^\\d{4}-\\d{2}-\\d{2}$", label: "日期格式 YYYY-MM-DD" },
                ]}
                label="预设正则"
                placeholder="请选择预设正则"
                fieldProps={{
                  onChange: (value: string) => {
                    setCustomRegexEnabled(value === "custom");
                    if (value !== "custom") {
                      form.setFieldsValue({ pattern: value });
                    }
                  },
                }}
              />
              <ProFormRadio.Group
                colProps={{ md: 12, xl: 12 }}
                options={[
                  { value: "i", label: "忽略大小写" },
                  { value: "", label: "区分大小写" },
                ]}
                name="patternFlags"
                label="正则标志"
                initialValue=""
              />
            </ProForm.Group>
            <ProFormText
              name="pattern"
              label="正则表达式"
              placeholder="请输入正则表达式，如：^[a-zA-Z]+$"
              disabled={!customRegexEnabled}
            />
            <ProFormText
              name="patternMessage"
              label="正则校验提示信息"
              placeholder="请输入正则校验提示信息"
              initialValue="格式不正确"
            />
          </>
        )}

        {/* 预设格式校验提示 */}
        {(validateType === "email" ||
          validateType === "phone" ||
          validateType === "idCard" ||
          validateType === "url") && (
          <ProFormText
            name="formatMessage"
            label="格式校验提示信息"
            placeholder="请输入格式校验提示信息"
            initialValue={
              validateType === "email"
                ? "请输入有效的邮箱地址"
                : validateType === "phone"
                ? "请输入有效的手机号码"
                : validateType === "idCard"
                ? "请输入有效的身份证号码"
                : "请输入有效的URL地址"
            }
          />
        )}

        {/* 自定义校验函数配置 */}
        {validateType === "custom" && (
          <>
            <ProFormTextArea
              name="customValidator"
              label="自定义校验函数"
              placeholder={`请输入自定义校验函数，如：
(value, formValues) => {
  if (value && value.length < 5) {
    return '长度不能小于5';
  }
  return true;
}`}
              fieldProps={{ rows: 6 }}
            />
            <ProFormText
              name="customMessage"
              label="默认错误提示"
              placeholder="请输入默认错误提示信息"
              initialValue="校验失败"
            />
          </>
        )}

        {/* 字段比较校验配置 */}
        {validateType === "compare" && (
          <>
            <ProForm.Group>
              <ProFormSelect
                colProps={{ md: 12, xl: 12 }}
                name="compareField"
                options={allComponents?.map((item: any) => ({
                  value: item.componentId,
                  label: item.componentLabel,
                }))}
                label="比较目标字段"
                placeholder="请选择比较目标字段"
              />
              <ProFormSelect
                colProps={{ md: 12, xl: 12 }}
                name="compareOperator"
                options={[
                  { value: "==", label: "等于" },
                  { value: "!=", label: "不等于" },
                  { value: ">", label: "大于" },
                  { value: "<", label: "小于" },
                  { value: ">=", label: "大于等于" },
                  { value: "<=", label: "小于等于" },
                ]}
                label="比较运算符"
                placeholder="请选择比较运算符"
              />
            </ProForm.Group>
            <ProFormText
              name="compareMessage"
              label="比较校验提示信息"
              placeholder="请输入比较校验提示信息"
              initialValue="字段值比较校验失败"
            />
          </>
        )}

        {/* 唯一性校验配置 */}
        {validateType === "unique" && (
          <>
            <ProForm.Group>
              <ProFormSelect
                colProps={{ md: 12, xl: 12 }}
                name="uniqueScope"
                options={[
                  { value: "form", label: "表单内唯一" },
                  { value: "table", label: "数据表唯一" },
                  { value: "global", label: "全局唯一" },
                ]}
                label="唯一性范围"
                placeholder="请选择唯一性范围"
              />
              <ProFormText
                colProps={{ md: 12, xl: 12 }}
                name="uniqueApiUrl"
                label="唯一性校验接口"
                placeholder="请输入唯一性校验接口URL"
              />
            </ProForm.Group>
            <ProFormText
              name="uniqueMessage"
              label="唯一性校验提示信息"
              placeholder="请输入唯一性校验提示信息"
              initialValue="该值已存在，请输入其他值"
            />
          </>
        )}

        {/* 通用配置 */}
        <ProForm.Group>
          <ProFormRadio.Group
            colProps={{ md: 12, xl: 12 }}
            options={[
              { value: "error", label: "错误" },
              { value: "warning", label: "警告" },
            ]}
            name="validateLevel"
            label="校验级别"
            initialValue="error"
          />
          <ProFormRadio.Group
            colProps={{ md: 12, xl: 12 }}
            options={[
              { value: true, label: "是" },
              { value: false, label: "否" },
            ]}
            name="stopOnFirstError"
            label="首次错误即停止"
            initialValue={true}
          />
        </ProForm.Group>
      </ProForm>
    </>
  );
};

export default FieldValidateEvent;
