// withMittFormComponent.tsx
import { eventTypeMap, reactEventTypes } from "@/utils/eventType"; // 导入事件映射表
import { ComponentEventBus, componentEventBus } from "@/utils/form/eventBus";
import { ComponentType, useEffect } from "react";

interface WithMittProps {
  eventKey: string; // 组件唯一标识
  // 可选：允许覆盖默认事件映射（如需自定义）
  customEventMappings?: Partial<
    Record<keyof typeof eventTypeMap, keyof ComponentEventBus>
  >;
}

function withMittFormComponent<P = {}>(
  Component: ComponentType<P>
): ComponentType<P & WithMittProps> {
  const MittFormComponent = (props: P & WithMittProps) => {
    const { eventKey, customEventMappings = {}, ...restProps } = props;

    // 触发 mitt 事件的通用方法
    const emit = <K extends keyof ComponentEventBus>(
      type: K,
      data: Omit<ComponentEventBus[K], "name"> & { name?: string } = {} as any
    ) => {
      componentEventBus.emit(type, { ...data, name: eventKey });
    };

    // 构建增强后的组件属性（自动绑定所有事件）
    const enhancedProps: Record<string, any> = { ...restProps };

    // 遍历所有事件类型，自动绑定
    reactEventTypes.forEach((reactEvent) => {
      // 确定 mitt 事件名（优先使用自定义映射，否则用默认）
      const mittEvent =
        customEventMappings[reactEvent] || eventTypeMap[reactEvent];

      // 绑定事件处理函数
      enhancedProps[reactEvent] = (...args: any[]) => {
        // 提取事件参数（适配不同事件的参数格式）
        let value: any;
        if (reactEvent === "onChange") {
          // 特殊处理 onChange：适配 e.target.value 或直接传值
          value =
            args[0]?.target?.value !== undefined
              ? args[0].target.value
              : args[0];
        } else {
          // 其他事件：默认取第一个参数（如事件对象、选中值等）
          value = args[0];
        }

        // 触发 mitt 事件
        emit(mittEvent as keyof ComponentEventBus, { value });

        // 保留组件原有事件逻辑
        if ((restProps as any)[reactEvent]) {
          (restProps as any)[reactEvent](...args);
        }
      };
    });

    // 组件卸载时清理（可选）
    useEffect(() => {
      return () => {
        // 无需手动移除事件，mitt 会通过 off 清理
      };
    }, [eventKey]);

    return <Component {...(enhancedProps as P & WithMittProps)} />;
  };

  return MittFormComponent;
}

export default withMittFormComponent;
