// import { getWorkFlowData, setWorkFlowData } from "@/api/index";
import { message } from "antd";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ErrorDialog from "./components/Dialog/ErrorDialog";
import ApproverDrawer from "./components/Drawer/ApproverDrawer";
import ConditionDrawer from "./components/Drawer/ConditionDrawer";
import CopyerDrawer from "./components/Drawer/CopyerDrawer";
import PromoterDrawer from "./components/Drawer/PromoterDrawer";
import RobotDrawer from "./components/Drawer/RobotDrawer";
import NodeWrap from "./components/NodeWrap";
import "./index.less";

const ProcessDesign = (props: any) => {
  let { setTableId, setIsTried } = props;
  let [errInfos, setErrInfos] = useState<any>([]);
  let [visible, setVisible] = useState<any>(false);
  let [curSize, setCurSize] = useState<any>(100);
  let [processConfig, setProcessConfig] = useState<any>({});
  let [nodeConfig, setNodeConfig] = useState<any>({ nodeUserList: [] });
  let [workFlowDef, setWorkFlowDef] = useState<any>({});
  let [flowPermission, setFlowPermission] = useState<any>([]);
  let [directorMaxLevel, setDirectorMaxLevel] = useState<any>(0);

  const [search] = useSearchParams();
  useEffect(() => {
    initData();
  }, []);
  const initData = () => {
    setNodeConfig({
      nodeName: "发起人",
      type: 0,
      priorityLevel: "",
      settype: "",
      selectMode: "",
      selectRange: "",
      directorLevel: "",
      examineMode: "",
      noHanderAction: "",
      examineEndDirectorLevel: "",
      ccSelfSelectFlag: "",
      conditionList: [],
      nodeUserList: [],
      childNode: {},
      conditionNodes: [],
    });
    setFlowPermission([]);
    setDirectorMaxLevel(4);
    setWorkFlowDef({ name: "流程模板" });
    setTableId("");
  };
  const toReturn = () => {
    //window.location.href = ""
  };
  const reErr = ({ childNode }: any, data: any = []) => {
    if (childNode) {
      let { type, error, nodeName, conditionNodes } = childNode;
      if (type === 1 || type === 2) {
        if (error) {
          data.push({
            name: nodeName,
            type: ["", "审核人", "抄送人"][type],
          });
        }
        reErr(childNode, data);
      } else if (type === 3) {
        reErr(childNode, data);
      } else if (type === 4) {
        for (var i = 0; i < conditionNodes.length; i++) {
          if (conditionNodes[i].error) {
            data.push({ name: conditionNodes[i].nodeName, type: "条件" });
          }
          reErr(conditionNodes[i], data);
        }
        reErr(childNode, data);
      }
    } else {
      return data;
    }
  };
  const saveSet = async () => {
    setIsTried(true);
    let data: any[] = [];
    reErr(nodeConfig, data);
    if (data.length !== 0) {
      setErrInfos(data);
      setVisible(true);
      return;
    }
    setProcessConfig({ ...processConfig, flowPermission });
    // eslint-disable-next-line no-console

    // let res = await setWorkFlowData(processConfig);
    message.success("设置成功");
  };
  const zoomSize = (type: number) => {
    if (type === 1) {
      if (curSize === 50) {
        return;
      }
      setCurSize(curSize - 10);
    } else {
      if (curSize === 300) {
        return;
      }
      setCurSize(curSize + 10);
    }
  };
  return (
    <>
      {/* <div className="fd-nav">
        <div className="fd-nav-left">
          <div className="fd-nav-back" onClick={toReturn}>
            <i className="anticon anticon-left"></i>
          </div>
          <div className="fd-nav-title">{workFlowDef.name}</div>
        </div>
        <div className="fd-nav-right">
          <Button className="button-publish" onClick={saveSet}>
            发 布
          </Button>
        </div>
      </div> */}
      <div className="fd-nav-content">
        <section className="dingflow-design">
          <div className="zoom">
            <div
              className={`zoom-out ${curSize === 50 ? "disabled" : ""}`}
              onClick={() => zoomSize(1)}
            ></div>
            <span>{curSize}%</span>
            <div
              className={`zoom-in ${curSize === 300 ? "disabled" : ""}`}
              onClick={() => zoomSize(2)}
            ></div>
          </div>
          <div
            className="box-scale"
            style={{ transform: `scale(${curSize / 100})` }}
          >
            <NodeWrap
              nodeConfig={nodeConfig}
              flowPermission={flowPermission}
              store={props}
              changeEvent={setNodeConfig}
              updateEvent={setFlowPermission}
            />
            <div className="end-node">
              <div className="end-node-circle"></div>
              <div className="end-node-text">流程结束</div>
            </div>
          </div>
        </section>
      </div>
      <ErrorDialog
        visible={visible}
        list={errInfos}
        store={props}
        setVisible={setVisible}
      />
      <ApproverDrawer directorMaxLevel={directorMaxLevel} store={props} />
      <PromoterDrawer store={props} />
      <CopyerDrawer store={props} />
      <ConditionDrawer store={props} />
      <RobotDrawer store={props} />
    </>
  );
};
export default ProcessDesign;
