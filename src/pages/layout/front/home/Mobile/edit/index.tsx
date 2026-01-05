import objectApi from "@/api/methods/object";
import ApplicationComponent from "@/components/DynamicComponent/application";
import { filterObjKeepValidKeys, setComponentValueMixKey } from "@/utils/obj";
import { useLocation } from "@umijs/max";
import { Button as MobileButton, Form as MobileForm, Toast } from "antd-mobile";
import { useEffect, useState } from "react";
import "./index.less";
const MobileEdit = () => {
  const { search } = useLocation();
  const [objectAssociatedInfo, setObjectAssociatedInfo] = useState<any>([]);
  // 实例id
  const instanceId = new URLSearchParams(search).get("id");
  // 对象id
  const objectId = new URLSearchParams(search).get("objectId");
  // 表名
  const tableName = new URLSearchParams(search).get("tableName");
  // 当前视图
  const [currentView, setCurrentView] = useState<any>(null);
  // 实例详情信息
  const [objectInstanceDetail, setObjectInstanceDetail] = useState<any>(null);
  // 获取对象视图信息
  const getObjectAssociatedInfo = async () => {
    const res: any = await objectApi.getObjectById({
      coId: objectId,
      body: ["CoFormView", "CustomTable"],
    });
    setObjectAssociatedInfo(res?.data ?? []);
  };
  // 获取实例详情信息
  const getObjectInstanceDetailById = async () => {
    const res: any = await objectApi.getObjectInstanceDetailById({
      tableName: tableName,
      id: instanceId,
    });
    setObjectInstanceDetail(res?.data?.obj ?? {});
  };
  useEffect(() => {
    getObjectAssociatedInfo();
  }, [objectId]);
  useEffect(() => {
    getObjectInstanceDetailById();
  }, [instanceId]);
  return (
    <div className="flex-1 h-full space-y-2 overflow-auto relative add-data-box">
      <MobileForm
        footer={
          <MobileButton block type="submit" color="primary" size="large">
            提交
          </MobileButton>
        }
        onFinish={async (values) => {
          const res: any = await objectApi.updateObjectInstance({
            coId: objectId,
            coFormViewId: objectInstanceDetail?.coFormViewId,
            tableName: tableName,
            entity: {
              id: instanceId,
              coFormView: {
                ...objectInstanceDetail?.coFormView,
                mobileViewComponentList: setComponentValueMixKey(
                  objectInstanceDetail?.coFormView?.mobileViewComponentList ||
                    [],
                  objectInstanceDetail?.coFormView
                    ?.mobileViewComponentMappingFieldInfoList || [],
                  values
                ),
              },
              dynamicFields: filterObjKeepValidKeys(
                values,
                objectInstanceDetail?.coFormView?.mobileViewComponentMappingFieldInfoList?.map(
                  (item: any) => item?.fieldName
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
        {objectInstanceDetail?.coFormView?.mobileViewComponentList?.map(
          (component: any) => (
            <ApplicationComponent
              key={component?.componentId}
              component={component}
              formDesign={"phone"}
              name={
                currentView?.mobileViewComponentMappingFieldInfoList?.find(
                  (field: any) => field?.componentId === component?.componentId
                )?.fieldName ?? component?.componentId
              }
              type={component?.componentType}
            />
          )
        )}
      </MobileForm>
    </div>
  );
};
export default MobileEdit;
