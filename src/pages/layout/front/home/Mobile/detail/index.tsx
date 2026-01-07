import objectApi from "@/api/methods/object";
import {
  filterObjKeepValidKeys,
  setComponentValueMixKey,
  showComponetValue,
} from "@/utils/obj";
import { useLocation } from "@umijs/max";
import {
  List,
  Button as MobileButton,
  Form as MobileForm,
  Popup,
  Toast,
} from "antd-mobile";
import { useEffect, useState } from "react";
import "./index.less";
const MobileDetail = () => {
  const { search } = useLocation();
  const [processVisible, setProcessVisible] = useState<boolean>(false);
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
        <List header={`${objectInstanceDetail?.dataName}详情`}>
          {objectInstanceDetail?.coFormView?.mobileViewComponentList?.map(
            (component: any) => (
              <List.Item
                key={component?.componentId}
                title={component?.componentName}
              >
                {showComponetValue(component)}
              </List.Item>
            )
          )}
        </List>
        <MobileButton
          block
          color="primary"
          size="large"
          fill="none"
          onClick={() => {
            setProcessVisible(true);
          }}
        >
          展示流程
        </MobileButton>
        {/* 展示流程弹窗 */}
        <Popup
          visible={processVisible}
          onMaskClick={() => {
            setProcessVisible(false);
          }}
          onClose={() => {
            setProcessVisible(false);
          }}
          bodyStyle={{ height: "40vh" }}
        >
          123
        </Popup>
      </MobileForm>
    </div>
  );
};
export default MobileDetail;
