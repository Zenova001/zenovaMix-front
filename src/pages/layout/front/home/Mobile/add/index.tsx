import objectApi from "@/api/methods/object";
import ApplicationComponent from "@/components/DynamicComponent/application";
import { filterObjKeepValidKeys, setComponentValueMixKey } from "@/utils/obj";
import { useLocation } from "@umijs/max";
import {
  Button as MobileButton,
  Form as MobileForm,
  Tabs,
  Toast,
} from "antd-mobile";
import { useEffect, useState } from "react";
import "./index.less";
const MobileAdd = () => {
  const { search } = useLocation();
  const [objectAssociatedInfo, setObjectAssociatedInfo] = useState<any>([]);
  const objectId = new URLSearchParams(search).get("objectId");
  // 当前视图
  const [currentView, setCurrentView] = useState<any>(null);
  // 获取表单布局信息
  const getObjectAssociatedInfo = async () => {
    const res: any = await objectApi.getObjectById({
      coId: objectId,
      body: ["CoFormView", "CustomTable"],
    });
    setObjectAssociatedInfo(res?.data ?? []);
    setCurrentView(res?.data?.coFormViewList?.[0]);
  };
  useEffect(() => {
    getObjectAssociatedInfo();
  }, [objectId]);
  return (
    <div className="flex-1 h-full space-y-2 overflow-auto relative add-data-box">
      <Tabs
        activeLineMode="fixed"
        activeKey={currentView?.id}
        onChange={(key) => {
          const index = objectAssociatedInfo?.coFormViewList?.findIndex(
            (item: any) => item.id === key
          );
          setCurrentView(objectAssociatedInfo?.coFormViewList?.[index]);
        }}
      >
        {objectAssociatedInfo?.coFormViewList?.map((item: any) => (
          <Tabs.Tab title={item?.coFormViewName} key={item?.id}>
            <div>
              <MobileForm
                footer={
                  <MobileButton
                    block
                    type="submit"
                    color="primary"
                    size="large"
                  >
                    提交
                  </MobileButton>
                }
                onFinish={async (values) => {
                  const res: any = await objectApi.addObjectInstance({
                    coId: objectId,
                    coFormViewId: currentView?.id,
                    tableName: objectAssociatedInfo?.tableName,
                    entity: {
                      coFormView: {
                        ...currentView,
                        mobileViewComponentList: setComponentValueMixKey(
                          currentView?.mobileViewComponentList || [],
                          currentView?.mobileViewComponentMappingFieldInfoList ||
                            [],
                          values
                        ),
                      },
                      dynamicFields: filterObjKeepValidKeys(
                        values,
                        currentView?.mobileViewComponentMappingFieldInfoList?.map(
                          (item: any) => item.fieldName
                        )
                      ),
                    },
                  });
                  if (res.code === "200") {
                    Toast.show({
                      icon: "success",
                      content: "保存成功",
                    });
                  }
                }}
              >
                {item?.mobileViewComponentList?.map((component: any) => (
                  <ApplicationComponent
                    key={component?.componentId}
                    component={component}
                    formDesign={"phone"}
                    name={
                      currentView?.mobileViewComponentMappingFieldInfoList?.find(
                        (field: any) =>
                          field?.componentId === component?.componentId
                      )?.fieldName ?? component?.componentId
                    }
                    type={component?.componentType}
                  />
                ))}
              </MobileForm>
            </div>
          </Tabs.Tab>
        ))}
      </Tabs>
    </div>
  );
};
export default MobileAdd;
