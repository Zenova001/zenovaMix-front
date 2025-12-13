// import { getWorkFlowData, setWorkFlowData } from "@/api/index";
import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import ErrorDialog from "./components/Dialog/ErrorDialog";
import ApproverDrawer from "./components/Drawer/ApproverDrawer";
import ConditionDrawer from "./components/Drawer/ConditionDrawer";
import CopyerDrawer from "./components/Drawer/CopyerDrawer";
import PromoterDrawer from "./components/Drawer/PromoterDrawer";
import RobotDrawer from "./components/Drawer/RobotDrawer";
import NodeWrap from "./components/NodeWrap";
import "./index.less";
const ProcessDesign = ({ nodeConfig, setNodeConfig }: any) => {
  let [errInfos, setErrInfos] = useState<any>([]);
  let [visible, setVisible] = useState<any>(false);
  let [curSize, setCurSize] = useState<any>(100);
  let [processConfig, setProcessConfig] = useState<any>({});
  let [workFlowDef, setWorkFlowDef] = useState<any>({});
  let [directorMaxLevel, setDirectorMaxLevel] = useState<any>(0);
  const [tableId, setTableId] = useState<any>("");
  const [isTried, setIsTried] = useState<any>(false);
  const [promoterDrawer, setPromoter] = useState<any>(false);
  const [flowPermission, setFlowPermission] = useState<any>([]);
  const [approverConfig, setApproverConfig] = useState<any>([]);
  const [copyerConfig, setCopyerConfig] = useState<any>([]);
  const [conditionsConfig, setConditionsConfig] = useState<any>([]);
  const [approverDrawer, setApprover] = useState<any>(false);
  const [copyerDrawer, setCopyer] = useState<any>(false);
  const [robotDrawer, setRobot] = useState<any>(false);
  const [conditionDrawer, setCondition] = useState<any>(false);
  const [flowPermission1, setFlowPermission1] = useState<any>([]);
  const [robotConfig, setRobotConfig] = useState<any>([]);
  const [conditionsConfig1, setConditionsConfig1] = useState<any>({
    conditionNodes: [],
  });
  const store = {
    promoterDrawer,
    flowPermission1,
    approverDrawer,
    copyerDrawer,
    robotDrawer,
    setRobot,
    conditionDrawer,
    conditionsConfig1,
    conditionsConfig,
    setCondition,
    copyerConfig,
    setCopyerConfig,
    setCopyer,
    approverConfig,
    setConditionsConfig1,
    setFlowPermission1,
    setConditionsConfig,
    setPromoter,
    setApprover,
    flowPermission,
    setFlowPermission,
    setApproverConfig,
    robotConfig,
    setRobotConfig,
  };
  useEffect(() => {
    initData();
  }, []);
  const initData = () => {
    setNodeConfig({
      nodeId: `start-${uuidv4()}`,
      nodeName: "开始节点",
      nodeType: "start",
      nodeDetail: "流程启动",
      basicConfig: {},
      eventScript: {},
      childNode: {
        nodeId: `end-${uuidv4()}`,
        nodeName: "结束节点",
        nodeType: "end",
        basicConfig: {},
        conditionScript: {},
      },
    });
    setFlowPermission([]);
    setDirectorMaxLevel(4);
    setWorkFlowDef({ name: "流程模板" });
    setTableId("");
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
      <div className="fd-nav-content process-box" id="process-content-box">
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
              store={store}
              changeEvent={setNodeConfig}
              updateEvent={setFlowPermission}
            />
          </div>
        </section>
      </div>
      <ErrorDialog
        visible={visible}
        list={errInfos}
        store={store}
        setVisible={setVisible}
      />
      <ApproverDrawer directorMaxLevel={directorMaxLevel} store={store} />
      <PromoterDrawer store={store} />
      <CopyerDrawer store={store} />
      <ConditionDrawer store={store} />
      <RobotDrawer store={store} />
    </>
  );
};
export default ProcessDesign;
