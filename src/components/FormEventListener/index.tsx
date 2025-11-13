import { FormViewContext, FormViewDispatchContext } from "@/utils/context";
import { eventTypeMap } from "@/utils/eventType";
import { componentEventBus } from "@/utils/form/eventBus";
import { produce } from "immer";
import { useContext, useEffect } from "react";

// 所有可能的 mitt 事件名
const allMittEvents = Object.values(eventTypeMap);

const FormEventListener = (props: {
  children?: React.ReactNode;
  triggerContent?: any[];
}) => {
  const { children, triggerContent } = props;
  const dispatch: any = useContext(FormViewDispatchContext);
  const components: any = useContext(FormViewContext);
  const handleEventMap: Record<string, (data: any) => void> = {
    attributeMapping: (data: any) => {
      const newComponents = produce(components, (draft: any) => {
        draft.forEach((item: any) => {
          if (item.componentId === data.triggerRule.targetFieldsOrComponents) {
            item.componentSetting[
              data.triggerRule.targetFieldsOrComponentsAttribute
            ] = eval(data.triggerRule.targetFieldsOrComponentsValue);
          }
        });
      });
      dispatch({
        type: "attributeMapping",
        data: newComponents,
      });
    },
  };
  useEffect(() => {
    // 事件处理映射（覆盖所有事件）
    const eventHandlers: Record<string, (data: any) => void> = {};
    triggerContent?.forEach((event) => {
      eventHandlers[event.triggerRule?.triggerEvent] = (data) => {
        // 这里添加对应事件的业务逻辑
        handleEventMap[event.triggerRule?.triggerContent]?.(event);
      };
      componentEventBus.on(
        event.triggerRule?.triggerEvent,
        eventHandlers[event.triggerRule?.triggerEvent]
      );
    });

    // 组件卸载时移除所有监听
    return () => {
      triggerContent?.forEach((event) => {
        componentEventBus.off(
          event.triggerRule?.triggerEvent,
          eventHandlers[event.triggerRule?.triggerEvent]
        );
      });
    };
  }, [triggerContent]);

  return <>{children}</>;
};

export default FormEventListener;
