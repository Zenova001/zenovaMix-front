import objectApi from "@/api/methods/object";
import MyIcon from "@/components/MyIcon";
import { useLocation, useModel } from "@umijs/max";
import { Button, Col, message, Modal, Row, Segmented } from "antd";
const Top = () => {
  const { listDesign, setListDesign } = useModel("list");
  const { search } = useLocation();
  const listViewId = new URLSearchParams(search).get("listViewId");
  const objectId = new URLSearchParams(search).get("objectId");
  const { pcListComponents, mobileListComponents, setMobileListComponents } =
    useModel("list");
  const { fields, pcFieldsMapping, mobileFieldsMapping } = useModel("field");

  // 保存列表设计
  const saveListViewDesign = async () => {
    if (mobileListComponents.length === 0) {
      Modal.confirm({
        title: "提示",
        content: "移动端组件为空，是否同步PC端组件并保存？",
        okText: "同步并保存",
        okType: "primary",
        onOk: async () => {
          setMobileListComponents(pcListComponents);
          const res: any = await objectApi.addListViewToApplication({
            coListView: {
              id: listViewId,
              pcViewComponentList: pcListComponents,
              mobileViewComponentList: mobileListComponents,
            },
            listViewRelatedCoId: objectId,
            listViewRelatedCtFieldList: fields,
          });
          if (res.code === "200") {
            message.success(res.msg || "保存组件成功");
          }
        },
      });
    } else {
      const res: any = await objectApi.addListViewToApplication({
        coListView: {
          id: listViewId,
          pcViewComponentList: pcListComponents,
          mobileViewComponentList: mobileListComponents,
          pcViewComponentMappingFieldInfoList: pcFieldsMapping,
          mobileViewComponentMappingFieldInfoList: mobileFieldsMapping,
        },
        listViewRelatedCoId: objectId,
        listViewRelatedCtFieldList: fields,
      });
      if (res.code === "200") {
        message.success(res.msg || "保存组件成功");
      }
    }
  };
  return (
    <div>
      <div className="text-center sticky top-0 z-10 p-2 bg-slate-700">
        <Row justify="start">
          <Col span={8}>
            <h1 className="text-white text-left h-full flex items-center">
              Zenova列表设计
            </h1>
          </Col>
          <Col span={8}>
            <Segmented
              value={listDesign}
              onChange={(val: any) => setListDesign(val)}
              options={[
                {
                  value: "pc",
                  icon: <MyIcon iconName="nova-pc" />,
                  label: "PC端设计",
                },
                {
                  value: "phone",
                  icon: <MyIcon iconName="nova-shouji" />,
                  label: "移动端设计",
                },
              ]}
            />
          </Col>
          <Col span={8}>
            <div className="flex justify-end items-center gap-2">
              <Button
                onClick={() => {
                  console.log(pcListComponents);
                }}
              >
                <MyIcon iconName="nova-caogaoxiang" />
                草稿
              </Button>
              <Button type="primary" onClick={saveListViewDesign}>
                <MyIcon iconName="nova-fabu" />
                保存
              </Button>
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Top;
