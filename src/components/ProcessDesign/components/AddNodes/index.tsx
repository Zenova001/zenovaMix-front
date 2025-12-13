import { Popover } from "antd";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import "./index.less";
const AddNodes = (props: any) => {
  const { childNodeP, changeEvent } = props;
  const [visible, setVisible] = useState(false);
  const addType = (e: any, type: any) => {
    e.stopPropagation();
    setVisible(false);
    if (type !== "gateway") {
      var data;
      if (type == "approver") {
        data = {
          nodeId: `approver-${uuidv4()}`,
          nodeName: "审核人",
          nodeDetail: "部门经理审批请假申请",
          basicConfig: {
            error: true,
            settype: 1,
            selectMode: 0,
            selectRange: 0,
            directorLevel: 1,
            examineMode: 1,
            noHanderAction: 1,
            examineEndDirectorLevel: 0,
            nodeUserList: [],
          },
          nodeType: "approver",
          eventScript: {},
          messageTemplate: {},
          childNode: childNodeP,
        };
      } else if (type == "copyer") {
        data = {
          nodeId: `copyer-${uuidv4()}`,
          nodeName: "抄送人",
          nodeType: "copyer",
          basicConfig: {
            ccSelfSelectFlag: 1,
            nodeUserList: [],
          },
          eventScript: {},
          childNode: childNodeP,
          nodeDetail: "部门经理审批请假申请",
        };
      } else if (type == "robot") {
        data = {
          nodeId: `robot-${uuidv4()}`,
          nodeName: "机器人",
          nodeType: "robot",
          basicConfig: {},
          eventScript: {},
          nodeDetail: "",
          childNode: childNodeP,
        };
      }
      changeEvent(data);
    } else {
      changeEvent({
        nodeId: `gateway-${uuidv4()}`,
        nodeName: "网关节点",
        nodeType: "gateway",
        nodeDetail: "",
        branchNodes: [
          {
            nodeId: `branch-${uuidv4()}`,
            nodeName: "条件1",
            nodeDetail: "部门经理审批请假申请",
            nodeType: "branch",
            priorityLevel: 1,
            conditionScript: {},
            childNode: childNodeP?.nodeType === "end" ? null : childNodeP,
          },
          {
            nodeId: `branch-${uuidv4()}`,
            nodeName: "条件2",
            nodeType: "branch",
            priorityLevel: 2,
            conditionScript: {},
            childNode: childNodeP?.nodeType === "end" ? null : childNodeP,
          },
        ],
        childNode: childNodeP,
        branchProcessingRule: "sequential",
      });
    }
  };
  const content = (
    <>
      <div className="add-node-popover-body">
        <a
          className="add-node-popover-item approver"
          onClick={(e) => addType(e, "approver")}
        >
          <div className="item-wrapper">
            <span className="iconfont"></span>
          </div>
          <p>审批人</p>
        </a>
        <a
          className="add-node-popover-item notifier"
          onClick={(e) => addType(e, "copyer")}
        >
          <div className="item-wrapper">
            <span className="iconfont"></span>
          </div>
          <p>抄送人</p>
        </a>
        <a
          className="add-node-popover-item condition"
          onClick={(e) => addType(e, "gateway")}
        >
          <div className="item-wrapper">
            <span className="iconfont"></span>
          </div>
          <p>条件分支</p>
        </a>
        <a
          className="add-node-popover-item robot"
          onClick={(e) => addType(e, "robot")}
        >
          <div className="item-wrapper">
            <span className="iconfont">🤖</span>
          </div>
          <p>机器人</p>
        </a>
      </div>
    </>
  );
  const handleOpenChange = (newOpen: boolean) => {
    setVisible(newOpen);
  };
  return (
    <div className="add-node-btn-box">
      <div className="add-node-btn ">
        <Popover
          placement="rightTop"
          trigger="click"
          open={visible}
          onOpenChange={handleOpenChange}
          content={content}
        >
          <button className="btn" type="button">
            <span className="iconfont"></span>
          </button>
        </Popover>
      </div>
    </div>
  );
};
export default AddNodes;
