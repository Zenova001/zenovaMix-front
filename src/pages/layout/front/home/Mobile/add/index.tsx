import { applicationApi } from "@/api/methods/application";
import ApplicationDynamicComponent from "@/components/DynamicComponent/application";
import { useLocation } from "@umijs/max";
import { Button as MobileButton, Form as MobileForm } from "antd-mobile";
import { useEffect, useState } from "react";
const MobileAdd = () => {
  const { search } = useLocation();
  const [formLayout, setFormLayout] = useState<any>([]);
  const formId = new URLSearchParams(search).get("formId");
  // 获取表单布局信息
  const getFormLayout = async (formId: string) => {
    const res: any = await applicationApi.getFormLayout({
      relatedFormId: formId,
    });
    setFormLayout(res?.data ?? []);
  };
  useEffect(() => {
    getFormLayout(formId || "");
  }, [formId]);
  return (
    <div className="p-2 flex-1 bg-gray-100 space-y-2 overflow-auto relative">
      {formLayout.length ? (
        <MobileForm
          name="mobileForm"
          footer={
            <MobileButton block type="submit" color="primary" size="large">
              提交
            </MobileButton>
          }
        >
          {JSON.parse(formLayout[0].layoutInfo)
            .allFormComponentInfo?.filter(
              (item: any) => item?.componentType !== "custom_void"
            )
            .map((component: any) => (
              <MobileForm.Item
                key={component.componentId}
                name={component.fieldInfo?.coreFieldName}
                label={component?.label ?? ""}
                // rules={component?.rules || []}
              >
                <ApplicationDynamicComponent
                  type={component?.componentType ?? ""}
                  props={component}
                  value={component?.componentValue}
                  component={component}
                  onChange={(val: any) => {}}
                />
              </MobileForm.Item>
            ))}
        </MobileForm>
      ) : (
        123
      )}
    </div>
  );
};
export default MobileAdd;
