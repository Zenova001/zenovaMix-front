/**
 * 字段事件 Hook
 * @description 提供在表单组件中使用字段触发事件和校验事件的能力
 */

import { useCallback, useMemo } from "react";
import { useModel } from "@umijs/max";
import {
  FieldTriggerEvent,
  FieldValidateEvent,
  executeTriggerEvents,
  executeValidateEvents,
  EventContext,
} from "./eventExecutor";

interface UseFieldEventsOptions {
  componentId: string;
  componentEvents?: any[];
}

interface UseFieldEventsReturn {
  // 事件处理器
  handleChange: (value: any) => void;
  handleBlur: (value: any) => void;
  handleFocus: (value: any) => void;
  handleClick: (e?: any) => void;
  handleDoubleClick: (e?: any) => void;
  handleMouseOver: (e?: any) => void;
  handleMouseOut: (e?: any) => void;
  handleInput: (value: any) => void;
  // 校验方法
  validateOnChange: (value: any) => Promise<{ valid: boolean; errors: any[] }>;
  validateOnBlur: (value: any) => Promise<{ valid: boolean; errors: any[] }>;
  validateOnSubmit: (value: any) => Promise<{ valid: boolean; errors: any[] }>;
  // 触发事件
  triggerEvents: FieldTriggerEvent[];
  // 校验事件
  validateEvents: FieldValidateEvent[];
}

/**
 * 解析组件事件
 */
const parseComponentEvents = (componentEvents: any[] = []) => {
  const triggerEvents: FieldTriggerEvent[] = [];
  const validateEvents: FieldValidateEvent[] = [];

  componentEvents.forEach((event) => {
    if (event.eventType === "trigger" || event.triggerEvent) {
      triggerEvents.push(event as FieldTriggerEvent);
    } else if (event.eventType === "validate" || event.validateType) {
      validateEvents.push(event as FieldValidateEvent);
    }
  });

  return { triggerEvents, validateEvents };
};

/**
 * 字段事件 Hook
 */
export const useFieldEvents = (
  options: UseFieldEventsOptions
): UseFieldEventsReturn => {
  const { componentId, componentEvents = [] } = options;
  const { components, updateComponent } = useModel("form");

  // 解析事件
  const { triggerEvents, validateEvents } = useMemo(
    () => parseComponentEvents(componentEvents),
    [componentEvents]
  );

  // 创建事件上下文
  const createContext = useCallback(
    (currentValue: any, formValues: Record<string, any> = {}): EventContext => ({
      currentValue,
      formValues,
      components,
      updateComponent,
      setFieldValue: (fieldName: string, value: any) => {
        // 通过 updateComponent 设置字段值
        const targetComponent = components.find(
          (c: any) => c.componentName === fieldName || c.componentId === fieldName
        );
        if (targetComponent) {
          updateComponent({
            ...targetComponent,
            componentValue: value,
          });
        }
      },
    }),
    [components, updateComponent]
  );

  // 值改变事件处理器
  const handleChange = useCallback(
    (value: any) => {
      if (triggerEvents.length > 0) {
        const context = createContext(value);
        executeTriggerEvents(triggerEvents, "change", context);
        executeTriggerEvents(triggerEvents, "listener", context);
      }
    },
    [triggerEvents, createContext]
  );

  // 失去焦点事件处理器
  const handleBlur = useCallback(
    (value: any) => {
      if (triggerEvents.length > 0) {
        const context = createContext(value);
        executeTriggerEvents(triggerEvents, "blur", context);
      }
    },
    [triggerEvents, createContext]
  );

  // 获得焦点事件处理器
  const handleFocus = useCallback(
    (value: any) => {
      if (triggerEvents.length > 0) {
        const context = createContext(value);
        executeTriggerEvents(triggerEvents, "focus", context);
      }
    },
    [triggerEvents, createContext]
  );

  // 点击事件处理器
  const handleClick = useCallback(
    (e?: any) => {
      if (triggerEvents.length > 0) {
        const context = createContext(e?.target?.value);
        executeTriggerEvents(triggerEvents, "click", context);
      }
    },
    [triggerEvents, createContext]
  );

  // 双击事件处理器
  const handleDoubleClick = useCallback(
    (e?: any) => {
      if (triggerEvents.length > 0) {
        const context = createContext(e?.target?.value);
        executeTriggerEvents(triggerEvents, "dblclick", context);
      }
    },
    [triggerEvents, createContext]
  );

  // 鼠标移入事件处理器
  const handleMouseOver = useCallback(
    (e?: any) => {
      if (triggerEvents.length > 0) {
        const context = createContext(e?.target?.value);
        executeTriggerEvents(triggerEvents, "mouseover", context);
      }
    },
    [triggerEvents, createContext]
  );

  // 鼠标移出事件处理器
  const handleMouseOut = useCallback(
    (e?: any) => {
      if (triggerEvents.length > 0) {
        const context = createContext(e?.target?.value);
        executeTriggerEvents(triggerEvents, "mouseout", context);
      }
    },
    [triggerEvents, createContext]
  );

  // 输入事件处理器
  const handleInput = useCallback(
    (value: any) => {
      if (triggerEvents.length > 0) {
        const context = createContext(value);
        executeTriggerEvents(triggerEvents, "input", context);
      }
    },
    [triggerEvents, createContext]
  );

  // 值改变时校验
  const validateOnChange = useCallback(
    async (value: any) => {
      return executeValidateEvents(validateEvents, "onChange", value, {});
    },
    [validateEvents]
  );

  // 失去焦点时校验
  const validateOnBlur = useCallback(
    async (value: any) => {
      return executeValidateEvents(validateEvents, "onBlur", value, {});
    },
    [validateEvents]
  );

  // 提交时校验
  const validateOnSubmit = useCallback(
    async (value: any) => {
      return executeValidateEvents(validateEvents, "onSubmit", value, {});
    },
    [validateEvents]
  );

  return {
    handleChange,
    handleBlur,
    handleFocus,
    handleClick,
    handleDoubleClick,
    handleMouseOver,
    handleMouseOut,
    handleInput,
    validateOnChange,
    validateOnBlur,
    validateOnSubmit,
    triggerEvents,
    validateEvents,
  };
};

export default useFieldEvents;
