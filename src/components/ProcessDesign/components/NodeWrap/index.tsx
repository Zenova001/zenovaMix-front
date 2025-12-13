import MyIcon from "@/components/MyIcon";
import { bgColors, placeholderList } from "@/const/process";
import {
  arrToStr,
  conditionStr,
  copyerStr,
  setApproverStr,
} from "@/utils/process";
import { Input } from "antd";
import { cloneDeep } from "lodash";
import { useEffect, useId, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import AddNode from "../AddNodes";
import "./index.less";
const NodeWrap = (props: any) => {
  const { nodeConfig, flowPermission, changeEvent, updateEvent, store } = props;
  const {
    isTried,
    flowPermission1,
    approverConfig1,
    copyerConfig1,
    conditionsConfig1,
    setPromoter,
    setApprover,
    setCopyer,
    setCondition,
    setFlowPermission,
    setApproverConfig,
    setCopyerConfig,
    setConditionsConfig,
    setRobotConfig,
    setRobot,
  } = store;
  const _uid = useId();
  const [config, setConfig]: any = useState({ nodeUserList: [] });
  const [defaultText, setDefaultText] = useState("");
  const [showText, setShowText] = useState("");
  const [isInputList, setIsInputList] = useState([]);
  const [isInput, setIsInput] = useState(false);

  useEffect(() => {
    setConfig(nodeConfig);
  }, [nodeConfig]);
  useEffect(() => {
    setDefaultText(placeholderList[config.type]);
    if (config.type == 1) {
      config.error = !setApproverStr(config);
    } else if (config.type == 2) {
      config.error = !copyerStr(config);
    } else if (config.type == 4) {
      resetConditionNodesErr();
    } else if (config.type == 3) {
      config.error = !setPromoter(config);
    }
  }, [config]);
  useEffect(() => {
    if (config.type == 0) {
      setShowText(arrToStr(flowPermission) || "所有人");
    } else if (config.type == 1) {
      setShowText(setApproverStr(config));
    } else if (config.type == 2) {
      setShowText(copyerStr(config));
    } else if (config.type == 3) {
      setShowText(setPromoter(config));
    }
  }, [config, flowPermission]);

  useEffect(() => {
    if (flowPermission1?.flag && flowPermission1?.id === _uid) {
      updateEvent(flowPermission1?.value);
    }
  }, [flowPermission1]);
  useEffect(() => {
    if (approverConfig1?.flag && approverConfig1?.id === _uid) {
      changeEvent(approverConfig1?.value);
    }
  }, [approverConfig1]);

  useEffect(() => {
    if (copyerConfig1?.flag && copyerConfig1?.id === _uid) {
      changeEvent(copyerConfig1?.value);
    }
  }, [copyerConfig1]);

  useEffect(() => {
    if (conditionsConfig1?.flag && conditionsConfig1?.id === _uid) {
      changeEvent(conditionsConfig1?.value);
    }
  }, [conditionsConfig1]);

  const resetConditionNodesErr = () => {
    for (var i = 0; i < config.branchNodes.length; i++) {
      config.branchNodes[i].error =
        conditionStr(config, i) == "请设置条件" &&
        i != config.branchNodes.length - 1;
    }
  };

  const clickEvent = (index?: any) => {
    if (index || index === 0) {
      let data: any = [...isInputList];
      data[index] = true;
      setIsInputList(data);
    } else {
      setIsInput(true);
    }
  };
  const InputEvent = (e: any, index?: any) => {
    if (index || index === 0) {
      let { branchNodes } = config;
      branchNodes[index].nodeName = e.target?.value;
      setConfig({ ...config, branchNodes });
    } else {
      setConfig({ ...config, nodeName: e.target?.value });
    }
  };
  const blurEvent = (index: any) => {
    if (index || index === 0) {
      let data: any = [...isInputList];
      data[index] = false;
      setIsInputList(data);
      let branchNodes = [...config?.branchNodes];
      branchNodes[index].nodeName = branchNodes[index]?.nodeName || "条件";
      changeEvent({ ...config, branchNodes });
    } else {
      setIsInput(false);
      changeEvent({ ...config, nodeName: config?.nodeName || defaultText });
    }
  };
  const delNode = () => {
    changeEvent(config.childNode ? { ...config.childNode } : null);
  };
  const addTerm = (e: any) => {
    e.preventDefault();
    const len = config.branchNodes.length + 1;
    config.branchNodes.push({
      nodeId: `branch-${uuidv4()}`,
      nodeName: "条件" + len,
      nodeType: "branch",
      priorityLevel: len,
      conditionScript: {},
      childNode: null,
    });
    resetConditionNodesErr();
    changeEvent(config);
  };
  const delTerm = (index: any) => {
    config.branchNodes.splice(index, 1);
    config.branchNodes.map((item: any, index: any) => {
      item.priorityLevel = index + 1;
      item.nodeName = `条件${index + 1}`;
    });
    resetConditionNodesErr();
    changeEvent({ ...config });
    if (config.branchNodes.length == 1) {
      if (config.childNode) {
        if (config.branchNodes[0].childNode) {
          reData(config.branchNodes[0].childNode, config.childNode);
        } else {
          config.branchNodes[0].childNode = config.childNode;
        }
      }
      changeEvent(config.branchNodes[0].childNode);
    }
  };
  const reData = (data: any, addData: any) => {
    if (!data.childNode) {
      data.childNode = addData;
    } else {
      reData(data.childNode, addData);
    }
  };
  const setPerson = (priorityLevel?: any) => {
    var { type } = config;
    if (type == 0) {
      setPromoter(true);
      setFlowPermission({
        value: flowPermission,
        flag: false,
        id: _uid,
      });
    } else if (type == 1) {
      setApprover(true);
      setApproverConfig({
        value: {
          ...cloneDeep(config),
          ...{ settype: config.settype ? config.settype : 1 },
        },
        flag: false,
        id: _uid,
      });
    } else if (type == 2) {
      setCopyer(true);
      setCopyerConfig({
        value: cloneDeep(config),
        flag: false,
        id: _uid,
      });
    } else if (type == 5) {
      setRobot(true);
      setRobotConfig({
        value: cloneDeep(config),
        flag: false,
        id: _uid,
      });
    } else {
      setCondition(true);
      setConditionsConfig({
        value: cloneDeep(config),
        priorityLevel,
        flag: false,
        id: _uid,
      });
    }
  };
  const arrTransfer = (index: any, type = 1) => {
    //向左-1,向右1
    config.branchNodes[index] = config.branchNodes.splice(
      index + type,
      1,
      config.branchNodes[index]
    )[0];
    config.branchNodes.map((item: any, index: any) => {
      item.priorityLevel = index + 1;
    });
    resetConditionNodesErr();
    changeEvent(config);
  };
  const changeConfig = (childNode: any, i: any) => {
    if (typeof i === "number") {
      let { branchNodes } = config;
      branchNodes[i].childNode = childNode;
      changeEvent({ ...config, branchNodes });
    } else {
      changeEvent({ ...config, childNode });
    }
  };
  const updateChildNode = (childNode: any, i: any) => {
    let { branchNodes } = config;
    branchNodes[i].childNode = childNode;
    changeEvent({ ...config, branchNodes });
  };

  return (
    <>
      {config.nodeType !== "gateway" && config.nodeType !== "end" && (
        <div className="node-wrap">
          <div
            className={`node-wrap-box ${
              config.nodeType == "start" ? "start-node" : ""
            } ${isTried && config.error ? "active error" : ""}`}
          >
            <div
              className="title w-full"
              style={{ background: `rgb(${bgColors[config.nodeType]})` }}
            >
              {config.nodeType == "start" ? (
                <span>
                  <span className="mr-1">
                    <MyIcon iconName="nova-kaishi" size={14} />
                  </span>

                  {config?.nodeName}
                </span>
              ) : (
                <>
                  <span className="iconfont">
                    {config.nodeType == "approver" ? (
                      ""
                    ) : config.nodeType == "copyer" ? (
                      ""
                    ) : (
                      <div className="flex items-center justify-center">
                        <MyIcon iconName="nova-zidongjiedian" size={18} />
                      </div>
                    )}
                  </span>
                  {isInput ? (
                    <Input
                      className="editable-title-input"
                      onBlur={() => blurEvent(undefined)}
                      onChange={(e) => InputEvent(e)}
                      onFocus={(e) => e.currentTarget.select()}
                      value={config.nodeName}
                      placeholder={defaultText}
                    />
                  ) : (
                    <span className="editable-title" onClick={clickEvent}>
                      {config?.nodeName}
                    </span>
                  )}
                  <div
                    className="absolute right-1 top-1 flex items-center justify-end"
                    onClick={delNode}
                  >
                    <MyIcon iconName="nova-guanbi" />
                  </div>
                </>
              )}
            </div>
            <div className="content" onClick={setPerson}>
              <div className="text">
                {!showText ? (
                  <span className="placeholder">请选择{defaultText}</span>
                ) : (
                  showText
                )}
              </div>
              <i className="anticon anticon-right arrow"></i>
            </div>
            {isTried && config.error ? (
              <div className="error_tip">
                <i className="anticon anticon-exclamation-circle"></i>
              </div>
            ) : (
              ""
            )}
          </div>
          <AddNode childNodeP={config.childNode} changeEvent={changeConfig} />
        </div>
      )}
      {config.nodeType === "end" && (
        <div className="node-wrap">
          <div
            className={`node-wrap-box ${
              config.nodeType == "end" ? "end-node" : ""
            } ${isTried && config.error ? "active error" : ""}`}
          >
            <div
              className="title w-full"
              style={{ background: `rgb(${bgColors[config.nodeType]})` }}
            >
              {config.nodeType == "end" ? (
                <span>
                  <span className="mr-1">
                    <MyIcon iconName="nova-tuichu1" size={14} />
                  </span>
                  {config?.nodeName}
                </span>
              ) : (
                <>
                  <span className="iconfont">
                    {config.nodeType == "approver" ? (
                      ""
                    ) : config.nodeType == "copyer" ? (
                      ""
                    ) : (
                      <div className="flex items-center justify-center">
                        <MyIcon iconName="nova-zidongjiedian" size={18} />
                      </div>
                    )}
                  </span>
                  {isInput ? (
                    <Input
                      className="editable-title-input"
                      onBlur={() => blurEvent(undefined)}
                      onChange={(e) => InputEvent(e)}
                      onFocus={(e) => e.currentTarget.select()}
                      value={config.nodeName}
                      placeholder={defaultText}
                    />
                  ) : (
                    <span className="editable-title" onClick={clickEvent}>
                      {config?.nodeName}
                    </span>
                  )}
                </>
              )}
            </div>
            <div className="content" onClick={setPerson}>
              <div className="text">
                {!showText ? (
                  <span className="placeholder">请选择{defaultText}</span>
                ) : (
                  showText
                )}
              </div>
              <i className="anticon anticon-right arrow"></i>
            </div>
            {isTried && config.error ? (
              <div className="error_tip">
                <i className="anticon anticon-exclamation-circle"></i>
              </div>
            ) : (
              ""
            )}
          </div>
        </div>
      )}
      {config.nodeType === "gateway" ? (
        <div className="branch-wrap">
          <div className="branch-box-wrap">
            <div className="branch-box">
              <button className="add-branch" onClick={addTerm}>
                添加条件
              </button>
              {config.branchNodes.map((item: any, index: any) => {
                return (
                  <div className="col-box" key={index}>
                    <div className="condition-node">
                      <div className="condition-node-box">
                        <div
                          className={`auto-judge ${
                            isTried && item.error ? "error active" : ""
                          }`}
                        >
                          {index != 0 ? (
                            <div
                              className="sort-left"
                              onClick={() => arrTransfer(index, -1)}
                            >
                              &lt;
                            </div>
                          ) : (
                            ""
                          )}
                          <div className="title-wrapper">
                            {isInputList[index] ? (
                              <Input
                                className="editable-title-input"
                                onBlur={() => blurEvent(index)}
                                onFocus={(e) => e.currentTarget.select()}
                                onChange={(e) => InputEvent(e, index)}
                                value={item.nodeName}
                              />
                            ) : (
                              <span
                                className="editable-title"
                                onClick={() => clickEvent(index)}
                              >
                                {item.nodeName}
                              </span>
                            )}
                            <span
                              className="priority-title"
                              onClick={() => setPerson(item.priorityLevel)}
                            >
                              优先级{item.priorityLevel}
                            </span>
                            <div
                              className="absolute right-[-10px] top-[-10px] flex items-center justify-end"
                              onClick={() => delTerm(index)}
                            >
                              <MyIcon iconName="nova-guanbi" />
                            </div>
                          </div>
                          {index != config.branchNodes.length - 1 ? (
                            <div
                              className="sort-right"
                              onClick={() => arrTransfer(index)}
                            >
                              &gt;
                            </div>
                          ) : (
                            ""
                          )}
                          <div
                            className="content"
                            onClick={() => setPerson(item.priorityLevel)}
                          >
                            {conditionStr(config, index)}
                          </div>
                          {isTried && item.error ? (
                            <div className="error_tip">
                              <i className="anticon anticon-exclamation-circle"></i>
                            </div>
                          ) : (
                            ""
                          )}
                        </div>
                        <AddNode
                          childNodeP={item.childNode}
                          changeEvent={(e: any) => updateChildNode(e, index)}
                        />
                      </div>
                    </div>
                    {item.childNode ? (
                      <NodeWrap
                        nodeConfig={item.childNode}
                        changeEvent={(e: any) => changeConfig(e, index)}
                        store={store}
                      />
                    ) : (
                      ""
                    )}
                    {index == 0 ? (
                      <>
                        <div className="top-left-cover-line"></div>
                        <div className="bottom-left-cover-line"></div>
                      </>
                    ) : (
                      ""
                    )}
                    {index == config.branchNodes.length - 1 ? (
                      <>
                        <div className="top-right-cover-line"></div>
                        <div className="bottom-right-cover-line"></div>
                      </>
                    ) : (
                      ""
                    )}
                  </div>
                );
              })}
            </div>
            <AddNode childNodeP={config.childNode} changeEvent={changeConfig} />
          </div>
        </div>
      ) : (
        ""
      )}
      {config.childNode && config.nodeType !== "end" ? (
        <NodeWrap
          nodeConfig={config.childNode}
          changeEvent={changeConfig}
          store={store}
        />
      ) : null}
    </>
  );
};

export default NodeWrap;
