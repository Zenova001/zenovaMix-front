/**
 * 表单事件执行器
 * @description 处理字段触发事件和校验事件的执行逻辑
 */

import { message } from "antd";

/**
 * 事件类型定义
 */
export interface FieldTriggerEvent {
  eventId: string;
  eventName: string;
  triggerEvent: string; // listener, change, click, dblclick, mouseover, mouseout, input, blur, focus, load, submit
  isCompare: "yes" | "no";
  compareConditionType?: string; // ==, !=, >=, <=, >, <, includes, !includes
  compareValueType?: "string" | "number";
  compareValue?: any;
  triggerContent: "show" | "hide" | "empty" | "attributeMapping";
  targetFieldsOrComponents: string;
  targetFieldsOrComponentsAttribute?: string;
  targetAttributeValue?: any;
  isTip: "yes" | "no";
  tipMessage?: string;
}

export interface FieldValidateEvent {
  eventId: string;
  eventName: string;
  validateTrigger: "onChange" | "onBlur" | "onSubmit" | "onInput";
  validateMode: "sync" | "async";
  validateType: string;
  validateConfig: Record<string, any>;
  validateMessage: string;
  validateLevel: "error" | "warning";
  stopOnFirstError: boolean;
}

export interface EventContext {
  currentValue: any;
  formValues: Record<string, any>;
  components: any[];
  updateComponent: (component: any) => void;
  setFieldValue: (fieldName: string, value: any) => void;
}

/**
 * 比较值
 */
const compareValues = (
  value1: any,
  value2: any,
  operator: string
): boolean => {
  switch (operator) {
    case "==":
      return value1 == value2;
    case "!=":
      return value1 != value2;
    case ">=":
      return Number(value1) >= Number(value2);
    case "<=":
      return Number(value1) <= Number(value2);
    case ">":
      return Number(value1) > Number(value2);
    case "<":
      return Number(value1) < Number(value2);
    case "includes":
      return String(value1).includes(String(value2));
    case "!includes":
      return String(value2).includes(String(value1));
    default:
      return false;
  }
};

/**
 * 查找目标组件
 */
const findTargetComponent = (
  components: any[],
  targetId: string
): any | null => {
  for (const component of components) {
    if (component.componentId === targetId) {
      return component;
    }
    // 递归查找嵌套组件
    if (component.componentSetting?.tabChildComponentList) {
      for (const tab of component.componentSetting.tabChildComponentList) {
        const found = findTargetComponent(tab.columns || [], targetId);
        if (found) return found;
      }
    }
    if (component.componentSetting?.columns) {
      const found = findTargetComponent(
        component.componentSetting.columns,
        targetId
      );
      if (found) return found;
    }
  }
  return null;
};

/**
 * 执行触发内容
 */
const executeTriggerContent = (
  event: FieldTriggerEvent,
  targetComponent: any,
  context: EventContext
): void => {
  const { updateComponent } = context;

  switch (event.triggerContent) {
    case "show":
      updateComponent({
        ...targetComponent,
        componentSetting: {
          ...targetComponent.componentSetting,
          isHide: false,
        },
      });
      break;

    case "hide":
      updateComponent({
        ...targetComponent,
        componentSetting: {
          ...targetComponent.componentSetting,
          isHide: true,
        },
      });
      break;

    case "empty":
      updateComponent({
        ...targetComponent,
        componentValue: "",
      });
      break;

    case "attributeMapping":
      if (event.targetFieldsOrComponentsAttribute && event.targetAttributeValue !== undefined) {
        const attributeKey = event.targetFieldsOrComponentsAttribute;
        let newValue = event.targetAttributeValue;

        // 处理特殊属性
        if (attributeKey === "disabled") {
          newValue = newValue === "true" || newValue === true;
        } else if (["span", "offset", "minRows", "maxRows"].includes(attributeKey)) {
          newValue = Number(newValue);
        }

        updateComponent({
          ...targetComponent,
          componentSetting: {
            ...targetComponent.componentSetting,
            [attributeKey]: newValue,
          },
        });
      }
      break;
  }

  // 显示提示信息
  if (event.isTip === "yes" && event.tipMessage) {
    message.info(event.tipMessage);
  }
};

/**
 * 执行字段触发事件
 */
export const executeFieldTriggerEvent = (
  event: FieldTriggerEvent,
  context: EventContext
): void => {
  const { currentValue, components } = context;

  // 检查比较条件
  if (event.isCompare === "yes") {
    const compareResult = compareValues(
      currentValue,
      event.compareValue,
      event.compareConditionType || "=="
    );
    if (!compareResult) {
      return; // 比较条件不满足，不执行
    }
  }

  // 查找目标组件
  const targetComponent = findTargetComponent(
    components,
    event.targetFieldsOrComponents
  );

  if (!targetComponent) {
    console.warn(`目标组件未找到: ${event.targetFieldsOrComponents}`);
    return;
  }

  // 执行触发内容
  executeTriggerContent(event, targetComponent, context);
};

/**
 * 执行字段校验事件
 */
export const executeFieldValidateEvent = async (
  event: FieldValidateEvent,
  value: any,
  formValues: Record<string, any>
): Promise<{ valid: boolean; message?: string }> => {
  const { validateType, validateConfig, validateMessage, validateLevel } = event;

  try {
    switch (validateType) {
      case "required":
        if (value === undefined || value === null || value === "") {
          return { valid: false, message: validateConfig.requiredMessage || validateMessage };
        }
        break;

      case "length":
        const strValue = String(value || "");
        const minLen = validateConfig.minLength;
        const maxLen = validateConfig.maxLength;
        if (minLen && strValue.length < Number(minLen)) {
          return { valid: false, message: validateConfig.lengthMessage || `最小长度为${minLen}` };
        }
        if (maxLen && strValue.length > Number(maxLen)) {
          return { valid: false, message: validateConfig.lengthMessage || `最大长度为${maxLen}` };
        }
        break;

      case "range":
        const numValue = Number(value);
        const minVal = validateConfig.minValue;
        const maxVal = validateConfig.maxValue;
        if (minVal !== undefined && numValue < Number(minVal)) {
          return { valid: false, message: validateConfig.rangeMessage || `最小值为${minVal}` };
        }
        if (maxVal !== undefined && numValue > Number(maxVal)) {
          return { valid: false, message: validateConfig.rangeMessage || `最大值为${maxVal}` };
        }
        break;

      case "pattern":
        const pattern = new RegExp(validateConfig.pattern, validateConfig.patternFlags || "");
        if (value && !pattern.test(String(value))) {
          return { valid: false, message: validateConfig.patternMessage || validateMessage };
        }
        break;

      case "email":
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (value && !emailPattern.test(String(value))) {
          return { valid: false, message: validateConfig.formatMessage || "请输入有效的邮箱地址" };
        }
        break;

      case "phone":
        const phonePattern = /^1[3-9]\d{9}$/;
        if (value && !phonePattern.test(String(value))) {
          return { valid: false, message: validateConfig.formatMessage || "请输入有效的手机号码" };
        }
        break;

      case "idCard":
        const idCardPattern = /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/;
        if (value && !idCardPattern.test(String(value))) {
          return { valid: false, message: validateConfig.formatMessage || "请输入有效的身份证号码" };
        }
        break;

      case "url":
        const urlPattern = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/;
        if (value && !urlPattern.test(String(value))) {
          return { valid: false, message: validateConfig.formatMessage || "请输入有效的URL地址" };
        }
        break;

      case "custom":
        if (validateConfig.customValidator) {
          try {
            // eslint-disable-next-line no-new-func
            const customFn = new Function("value", "formValues", `return (${validateConfig.customValidator})(value, formValues)`);
            const result = customFn(value, formValues);
            if (result !== true) {
              return { valid: false, message: typeof result === "string" ? result : validateConfig.customMessage };
            }
          } catch (e) {
            console.error("自定义校验函数执行错误:", e);
            return { valid: false, message: "自定义校验函数执行错误" };
          }
        }
        break;

      case "compare":
        const compareFieldValue = formValues[validateConfig.compareField];
        const compareOp = validateConfig.compareOperator || "==";
        if (!compareValues(value, compareFieldValue, compareOp)) {
          return { valid: false, message: validateConfig.compareMessage || "字段比较校验失败" };
        }
        break;

      case "unique":
        // 唯一性校验需要调用后端接口
        if (validateConfig.uniqueApiUrl) {
          try {
            const response = await fetch(validateConfig.uniqueApiUrl, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ value, formValues }),
            });
            const result = await response.json();
            if (!result.unique) {
              return { valid: false, message: validateConfig.uniqueMessage || "该值已存在" };
            }
          } catch (e) {
            console.error("唯一性校验接口调用失败:", e);
          }
        }
        break;
    }

    return { valid: true };
  } catch (error) {
    console.error("校验事件执行错误:", error);
    return { valid: false, message: "校验执行错误" };
  }
};

/**
 * 批量执行触发事件
 */
export const executeTriggerEvents = (
  events: FieldTriggerEvent[],
  triggerType: string,
  context: EventContext
): void => {
  const matchedEvents = events.filter((e) => e.triggerEvent === triggerType);
  matchedEvents.forEach((event) => {
    executeFieldTriggerEvent(event, context);
  });
};

/**
 * 批量执行校验事件
 */
export const executeValidateEvents = async (
  events: FieldValidateEvent[],
  triggerType: string,
  value: any,
  formValues: Record<string, any>
): Promise<{ valid: boolean; errors: Array<{ message: string; level: string }> }> => {
  const matchedEvents = events.filter((e) => e.validateTrigger === triggerType);
  const errors: Array<{ message: string; level: string }> = [];

  for (const event of matchedEvents) {
    const result = await executeFieldValidateEvent(event, value, formValues);
    if (!result.valid && result.message) {
      errors.push({ message: result.message, level: event.validateLevel });
      if (event.stopOnFirstError) {
        break;
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

export default {
  executeFieldTriggerEvent,
  executeFieldValidateEvent,
  executeTriggerEvents,
  executeValidateEvents,
};
