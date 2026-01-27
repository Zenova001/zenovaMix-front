import {
  ArrowLeftOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  CloseOutlined,
  DeleteOutlined,
  FunctionOutlined,
  PlusOutlined,
  ScheduleOutlined,
  SettingOutlined,
  UnorderedListOutlined,
} from "@ant-design/icons";
import {
  Button,
  Col,
  Collapse,
  CollapseProps,
  Empty,
  Modal,
  notification,
  Row,
  Space,
  Splitter,
} from "antd";
import _ from "lodash";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { StyleSpec } from "style-mod";
import { v4 as uuidv4 } from "uuid";
import {
  ContextSource,
  CustomCompletions,
  MixScriptNode,
} from "../../scripts/common/base";
import BaseEditor from "../BaseEditor";
import { ContextSourceConfig } from "../ContextSourceConfig";
import FormulaManagement from "../FormulaManagement";
import MixScriptNodeBaseConfig from "../MixScriptNodeBaseConfig";
import ThemeStyleConfig from "../ThemeStyleConfig";
import { VarFunTree } from "../VarFunTree";

export interface DependencyCallbackFunction {
  // 根据过滤条件获取自定义对象分页信息
  getCustomObjectPageInfoByFilterConditions?: Function;
  getCoFormViewPageInfoByFilterConditions?: Function;
  getCoBaseInstancePageInfoByFilterConditions?: Function;
  getApprovalProcessTemplatePageInfoByFilterConditions?: Function;
  getApprovalProcessInstancePageInfoByFilterConditions?: Function;

  // 跟自定义公式相关
  getCustomFormulaPageInfoByFilterConditions?: Function;
  insertCustomFormula?: Function;
  updateCustomFormula?: Function;
}

export interface CommonCodeEditorProps {
  title?: string;
  mixScriptNode?: MixScriptNode;

  openCodeEditor: boolean;
  setOpenCodeEditor: React.Dispatch<React.SetStateAction<MixScriptNode | null>>;

  staticContextSourceList?: ContextSource[];
  submitCallback?: (mixScriptNode: MixScriptNode) => void;

  dependencyCallbackFunction?: DependencyCallbackFunction;
  checkCodeCallback?: (
    code: string,
    logger: (...message: any) => void,
    mixScriptNode: MixScriptNode,
    contextSourceList: ContextSource[]
  ) => void;
  mode?: string;
}

// 定义日志条目接口
interface LogEntry {
  id: string;
  timestamp: number;
  message: string;
  type: "info" | "success" | "warning" | "error";
}

function CommonCodeEditor(commonCodeEditorProps?: CommonCodeEditorProps) {
  const {
    title = "代码编辑器",
    mixScriptNode,
    openCodeEditor,
    setOpenCodeEditor,
    staticContextSourceList,
    submitCallback,
    dependencyCallbackFunction,
    checkCodeCallback,
    mode,
  } = commonCodeEditorProps || {};

  // 生成编辑器唯一ID
  const editorId = useMemo(() => {
    // 尝试从localStorage获取已保存的ID，否则生成新ID
    const savedId = localStorage.getItem("commonCodeEditorId");
    if (savedId) {
      return savedId;
    } else {
      const newId = uuidv4();
      localStorage.setItem("commonCodeEditorId", newId);
      return newId;
    }
  }, []);

  // 日志状态管理
  const [logs, setLogs] = useState<LogEntry[]>([]);

  // 从localStorage加载日志
  useEffect(() => {
    const loadLogs = () => {
      try {
        const savedLogs = localStorage.getItem(`editorLogs_${editorId}`);
        if (savedLogs) {
          setLogs(JSON.parse(savedLogs));
        }
      } catch (error) {
        console.error("Failed to load logs from localStorage:", error);
      }
    };

    loadLogs();
  }, [editorId]);

  // 保存日志到localStorage
  useEffect(() => {
    try {
      localStorage.setItem(`editorLogs_${editorId}`, JSON.stringify(logs));
    } catch (error) {
      console.error("Failed to save logs to localStorage:", error);
    }
  }, [logs, editorId]);

  // 添加日志条目
  const addLog = useCallback(
    (
      message: string,
      type: "info" | "success" | "warning" | "error" = "info"
    ) => {
      const newLog: LogEntry = {
        id: uuidv4(),
        timestamp: Date.now(),
        message,
        type,
      };
      setLogs((prevLogs) => [...prevLogs, newLog]);
    },
    []
  );

  // 清空日志
  const clearLogs = useCallback(() => {
    setLogs([]);
    localStorage.removeItem(`editorLogs_${editorId}`);
  }, [editorId]);

  // 其他状态...
  const [customTheme, setCustomTheme] = useState<
    { [p: string]: StyleSpec } | undefined
  >();

  // 处理主题更新
  const handleThemeUpdate = (themeConfig: { [p: string]: StyleSpec }) => {
    setCustomTheme(themeConfig);
  };

  /**
   * 辅助公式是否显示
   */
  const [isShowFormulaHelper, setShowFormulaHelper] = useState(false);
  /**
   * 辅助公式大小
   */
  const [formulaHelperSize, setFormulaHelperSize] = useState<
    (number | string)[]
  >(["0", "100%"]);
  const openFormulaHelper = () => {
    setFormulaHelperSize(["30%", "70%"]);
    setShowFormulaHelper(false);
  };
  const closeFormulaHelper = () => {
    setFormulaHelperSize(["0", "100%"]);
    setShowFormulaHelper(true);
  };
  useEffect(() => {
    if (formulaHelperSize[0] === "0" || formulaHelperSize[0] === 0) {
      setShowFormulaHelper(true);
    } else {
      setShowFormulaHelper(false);
    }
  }, [formulaHelperSize]);

  /**
   * 辅助公式是否显示
   */
  const [isShowConfigView, setShowConfigView] = useState(false);
  /**
   * 配置视图大小
   */
  const [configViewSize, setConfigViewSize] = useState<(number | string)[]>([
    "100%",
    "0",
  ]);
  const openConfigView = () => {
    setConfigViewSize(["0", "100%"]);
    setShowConfigView(true);
  };
  const closeConfigView = () => {
    setConfigViewSize(["100%", "0"]);
    setShowConfigView(false);
  };
  useEffect(() => {
    if (configViewSize[0] === "0" || configViewSize[0] === 0) {
      setShowConfigView(true);
    } else {
      setShowConfigView(false);
    }
  }, [configViewSize]);

  /**
   * 日志视图是否显示
   */
  const [isShowLogView, setShowLogView] = useState(false);
  /**
   * 日志视图大小
   */
  const [logViewSize, setLogViewSize] = useState<(number | string)[]>([
    "100%",
    "0",
  ]);
  const openLogView = () => {
    setLogViewSize(["70%", "30%"]);
    setShowLogView(true);
  };
  const closeLogView = () => {
    setLogViewSize(["100%", "0"]);
    setShowLogView(false);
  };
  useEffect(() => {
    if (logViewSize[1] === "0" || logViewSize[1] === 0) {
      setShowLogView(false);
    } else {
      setShowLogView(true);
    }
  }, [logViewSize]);

  // 父组件中使用
  const editorRef = useRef<React.ElementRef<typeof BaseEditor>>(null);
  const formulaHelperRef = useRef<React.ElementRef<typeof BaseEditor>>(null);
  // 调用子组件方法，插入内容到光标处
  const insertContentOnEditorCursor = useCallback((content: string) => {
    if (editorRef.current) {
      editorRef.current?.insertContentOnEditorCursor(content);
      addLog(`插入内容：${content}`, "success");
    } else {
      addLog(`插入内容失败：${content}`, "error");
    }
  }, []); // 空依赖数组，确保函数不会频繁重新创建

  const testCode = `/***Cm-OnlyReadCode-START***/
/***Cm-OnlyReadCode-Title#测试只读代码块-代码前缀***/


testCode


/***Cm-OnlyReadCode-END***/

/***Cm-Markdown-START***/
/***Cm-Markdown-Title#测试只读代码块-代码前缀***/
# 代表意义的Markdown示例

## 强调文本

&zwnj;**这是粗体文本**&zwnj;，而*这是斜体文本*。

## 引用

> 这是一个引用，可以用于强调重要观点或引用他人的话。

## 代码块

这是一段行内代码：\`print("Hello, world!")\`。

\`\`\`python
# 这是一个代码块示例
def hello_world():
    print("Hello, world!")

\`\`\`

/***Cm-Markdown-END***/
`;

  const initFormulaHelperValueContent = `/***Cm-OnlyReadCode-START***/
/***Cm-OnlyReadCode-Title#测试只读代码块-代码前缀***/

暂无公式解释

/***Cm-OnlyReadCode-END***/`;

  // 添加本地状态管理
  const [localMixScriptNode, setLocalMixScriptNode] = useState<MixScriptNode>(
    _.cloneDeep(mixScriptNode || {})
  );
  // 当外部mixScriptNode变化时，同步到本地状态
  useEffect(() => {
    if (mixScriptNode) {
      setLocalMixScriptNode(_.cloneDeep(mixScriptNode));
    }
  }, [mixScriptNode]);

  // 更新scriptPrefixStr和scriptSuffixStr的引用
  let scriptPrefixStr = localMixScriptNode?.scriptPrefixStr ?? "";
  let scriptSuffixStr = localMixScriptNode?.scriptSuffixStr ?? "";
  let initScript =
    scriptPrefixStr + (mixScriptNode?.scriptStr ?? "") + scriptSuffixStr;

  const [codeEditorValue, setCodeEditorValue] = useState(initScript);
  const [formulaHelperValue, setFormulaHelperValue] = useState(
    initFormulaHelperValueContent
  );
  const [doResize, setDoResize] = useState(
    new Date().getTime() + Math.random() * 1000
  );

  useEffect(() => {
    // let newCodeEditorValue = codeEditorValue.replace(localMixScriptNode?.scriptPrefixStr ?? '', '').replace(localMixScriptNode?.scriptSuffixStr ?? '', '');
    initScript =
      localMixScriptNode?.scriptPrefixStr +
      (mixScriptNode?.scriptStr ?? "") +
      localMixScriptNode?.scriptSuffixStr;
    setCodeEditorValue(initScript);
  }, [
    localMixScriptNode?.scriptPrefixStr,
    localMixScriptNode?.scriptSuffixStr,
  ]);

  // 提交
  // const onSubmit = useCallback(() => {
  //     if (mixScriptNode) {
  //         mixScriptNode['scriptStr'] = codeEditorValue.replace(scriptPrefixStr, '').replace(scriptSuffixStr, '');
  //     }
  //     // console.log('提交', mixScriptNode);
  //     if (submitCallback && mixScriptNode) {
  //         submitCallback(mixScriptNode);
  //     }
  // }, [codeEditorValue]);
  // 更新提交函数
  const onSubmit = useCallback(() => {
    // 更新本地状态的scriptStr
    setLocalMixScriptNode((prev) => ({
      ...prev,
      scriptStr: codeEditorValue
        .replace(localMixScriptNode?.scriptPrefixStr ?? "", "")
        .replace(localMixScriptNode?.scriptSuffixStr ?? "", ""),
    }));

    // 如果需要更新外部对象
    if (mixScriptNode) {
      Object.assign(mixScriptNode, localMixScriptNode, {
        scriptPrefixStr: localMixScriptNode?.scriptPrefixStr,
        scriptSuffixStr: localMixScriptNode?.scriptSuffixStr,
        scriptStr: codeEditorValue
          .replace(localMixScriptNode?.scriptPrefixStr ?? "", "")
          .replace(localMixScriptNode?.scriptSuffixStr ?? "", ""),
      });
    }

    if (submitCallback && mixScriptNode) {
      submitCallback(mixScriptNode);
    }
  }, [codeEditorValue, localMixScriptNode]);

  // 在 BaseEditor 组件中添加一个新的 useEffect
  useEffect(() => {
    const handleResize = () => {
      setDoResize(new Date().getTime() + Math.random() * 1000);
      console.log("窗口大小变化，触发重新布局：" + doResize);
    };

    window.addEventListener("resize", handleResize);

    // 清理函数：移除事件监听器
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []); // 空依赖数组，只在组件挂载和卸载时执行

  // 上下文来源
  const [currentContextSourceList, setCurrentContextSourceList] = useState<
    ContextSource[]
  >([]);

  const cofigViewItems: CollapseProps["items"] = [
    {
      key: "1",
      label: "上下文来源",
      children: (
        <ContextSourceConfig
          language={"javascript"}
          staticContextSourceList={staticContextSourceList}
          currentContextSourceList={currentContextSourceList}
          setCurrentContextSourceList={setCurrentContextSourceList}
          dependencyCallbackFunction={dependencyCallbackFunction}
        ></ContextSourceConfig>
      ),
      extra: (
        <SettingOutlined
          onClick={(event) => {
            // If you don't want click extra trigger collapse, you can prevent this:
            event.stopPropagation();
          }}
        />
      ),
    },
    {
      key: "2",
      label: "基础配置",
      children: (
        <MixScriptNodeBaseConfig
          mixScriptNode={localMixScriptNode}
          setMixScriptNode={setLocalMixScriptNode}
          mode={mode}
        />
      ),
      extra: (
        <SettingOutlined
          onClick={(event) => {
            // If you don't want click extra trigger collapse, you can prevent this:
            event.stopPropagation();
          }}
        />
      ),
    },
    {
      key: "3",
      label: "扩展公式",
      children: (
        <FormulaManagement
          getCustomFormulaPageInfoByFilterConditions={
            dependencyCallbackFunction?.getCustomFormulaPageInfoByFilterConditions
          }
          insertCustomFormula={dependencyCallbackFunction?.insertCustomFormula}
          updateCustomFormula={dependencyCallbackFunction?.updateCustomFormula}
        ></FormulaManagement>
      ),
      extra: (
        <SettingOutlined
          onClick={(event) => {
            // If you don't want click extra trigger collapse, you can prevent this:
            event.stopPropagation();
          }}
        />
      ),
    },
    {
      key: "4",
      label: "主题样式",
      children: <ThemeStyleConfig onThemeUpdate={handleThemeUpdate} />,
      extra: (
        <SettingOutlined
          onClick={(event) => {
            // If you don't want click extra trigger collapse, you can prevent this:
            event.stopPropagation();
          }}
        />
      ),
    },
  ];

  const contextSourceList = useMemo<ContextSource[]>(
    () => [
      {
        tenantId: 12345678,
        sourceId: "2004154115742822400",
        sourceObject: {},
        sourceClass: "com.xz.jc.products.object.entity.CustomObject",
        sourceName: "小行星",
        sourcePath: "",
        isTemplateDefinitionInstanceFormula: true,
        sourceInstanceTable: "",
        isTemplateToInstance: false,
      },
    ],
    []
  ); // 空依赖数组，表示只在组件首次渲染时创建

  const [varArray, setVarArray] = useState<CustomCompletions[]>([]);
  const [funArray, setFunArray] = useState<CustomCompletions[]>([]);
  const [formulaDefinitionCommonVars, setFormulaDefinitionCommonVars] =
    useState<CustomCompletions[]>([]);
  const [formulaDefinitionCommonFuns, setFormulaDefinitionCommonFuns] =
    useState<CustomCompletions[]>([]);
  const [extendCustomCompletions, setExtendCustomCompletions] = useState<
    CustomCompletions[]
  >([]);

  // 校验代码
  const checkCode = () => {
    // 这里需要根据BaseEditor的实际API进行调整
    let code = codeEditorValue;

    if (mixScriptNode) {
      mixScriptNode["scriptStr"] = codeEditorValue
        .replace(localMixScriptNode?.scriptPrefixStr ?? "", "")
        .replace(localMixScriptNode?.scriptSuffixStr ?? "", "");
    }

    if (code) {
      if (checkCodeCallback) {
        checkCodeCallback(
          code,
          addLog,
          mixScriptNode ?? {},
          currentContextSourceList
        );
        openLogView();
        closeConfigView();
      } else {
        notification.warning({
          message: "校验代码",
          description: "未定义校验代码函数！",
          placement: "topRight",
          duration: 3,
        });
      }
    } else {
      addLog("校验代码时获取代码为空", "error");
    }
  };

  return (
    <>
      <Modal
        closable={false}
        footer={null}
        title={
          <>
            <div className="flex items-center justify-between">
              <span style={{ fontSize: "16px", fontWeight: "bold" }}>
                {title}
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: "normal",
                    color: "gray",
                  }}
                >
                  ({mixScriptNode?.codeName})
                </span>
              </span>
              <Space>
                {isShowFormulaHelper ? (
                  <Button
                    onClick={() => {
                      openFormulaHelper();
                      closeConfigView();
                      setDoResize(new Date().getTime() + Math.random() * 1000);
                    }}
                  >
                    <FunctionOutlined />
                    辅助公式
                    <CheckCircleOutlined />
                  </Button>
                ) : (
                  <Button
                    color="primary"
                    variant="outlined"
                    onClick={() => {
                      closeFormulaHelper();
                      closeConfigView();
                      setDoResize(new Date().getTime() + Math.random() * 1000);
                    }}
                  >
                    <FunctionOutlined />
                    辅助公式
                    <CloseCircleOutlined />
                  </Button>
                )}
                {isShowLogView ? (
                  <Button
                    color="primary"
                    variant="outlined"
                    onClick={() => {
                      closeLogView();
                      closeConfigView();
                      setDoResize(new Date().getTime() + Math.random() * 1000);
                    }}
                  >
                    <UnorderedListOutlined />
                    日志
                    <CloseCircleOutlined />
                  </Button>
                ) : (
                  <Button
                    onClick={() => {
                      openLogView();
                      closeConfigView();
                      setDoResize(new Date().getTime() + Math.random() * 1000);
                    }}
                  >
                    <UnorderedListOutlined />
                    日志
                    <CheckCircleOutlined />
                  </Button>
                )}
                {isShowConfigView ? (
                  <Button
                    color="primary"
                    variant="outlined"
                    onClick={closeConfigView}
                  >
                    <SettingOutlined />
                    配置
                    <CloseCircleOutlined />
                  </Button>
                ) : (
                  <Button
                    onClick={() => {
                      openConfigView();
                      closeLogView();
                      closeFormulaHelper();
                      setDoResize(new Date().getTime() + Math.random() * 1000);
                    }}
                  >
                    <SettingOutlined />
                    配置
                    <CheckCircleOutlined />
                  </Button>
                )}
                <Button onClick={checkCode}>
                  <ScheduleOutlined />
                  校验
                </Button>
                <Button
                  onClick={() => {
                    setOpenCodeEditor?.(null);
                    closeLogView();
                    closeFormulaHelper();
                    closeConfigView();
                  }}
                >
                  取消
                </Button>
                <Button onClick={onSubmit} type="primary">
                  提交
                </Button>
              </Space>
            </div>
          </>
        }
        width={"80%"}
        onCancel={() => setOpenCodeEditor?.(null)}
        open={openCodeEditor}
        destroyOnHidden
      >
        <div className="overflow-hidden h-[65vh]">
          <Splitter
            onResize={(size: number[]) => {
              setConfigViewSize(size);
              setDoResize(new Date().getTime() + Math.random() * 1000);
            }}
          >
            <Splitter.Panel
              collapsible={{
                start: true,
                end: true,
              }}
              defaultSize="100%"
              min="0"
              max="100%"
              size={configViewSize[0]}
            >
              <Splitter
                onResize={(size: number[]) => {
                  setFormulaHelperSize(size);
                  setDoResize(new Date().getTime() + Math.random() * 1000);
                }}
              >
                <Splitter.Panel
                  collapsible={{
                    start: true,
                    end: true,
                  }}
                  defaultSize="30%"
                  min="0"
                  max="70%"
                  size={formulaHelperSize[0]}
                >
                  <Splitter layout="vertical">
                    <Splitter.Panel
                      defaultSize="100%"
                      collapsible={{
                        start: true,
                        end: true,
                      }}
                    >
                      {/*变量或函数列表*/}
                      <VarFunTree
                        contextSourceList={currentContextSourceList}
                        insertContentOnEditorCursor={
                          insertContentOnEditorCursor
                        }
                        formulaDefinitionCommonVars={
                          formulaDefinitionCommonVars
                        }
                        formulaDefinitionCommonFuns={
                          formulaDefinitionCommonFuns
                        }
                        setFormulaHelperValue={setFormulaHelperValue}
                        setVarArray={setVarArray}
                        setFunArray={setFunArray}
                      ></VarFunTree>
                    </Splitter.Panel>
                    <Splitter.Panel
                      defaultSize="0"
                      collapsible={{
                        start: true,
                        end: true,
                      }}
                    >
                      <Row align={"top"}>
                        <Col span={20}>
                          <Button
                            icon={<ArrowLeftOutlined />}
                            type={"link"}
                            shape={"circle"}
                          ></Button>
                          Default size card
                        </Col>
                        <Col span={4} className={"text-right"}>
                          <Button
                            icon={<PlusOutlined />}
                            shape={"circle"}
                          ></Button>
                        </Col>
                      </Row>
                      <BaseEditor
                        ref={formulaHelperRef}
                        doResize={doResize}
                        readOnly={false}
                        value={formulaHelperValue}
                        language={"java"}
                        containerId={"baseEditorView-formula"}
                        varArray={varArray}
                        funArray={funArray}
                        extendCustomCompletions={extendCustomCompletions}
                        onChange={(value) => {
                          // console.log("BaseEditor-onChange", value);
                          // setCodeEditorValue(value);
                        }}
                      />
                    </Splitter.Panel>
                  </Splitter>
                </Splitter.Panel>
                <Splitter.Panel
                  collapsible={{
                    start: true,
                    end: true,
                  }}
                  size={formulaHelperSize[1]}
                >
                  <Splitter
                    onResize={(size: number[]) => {
                      setLogViewSize(size);
                      setDoResize(new Date().getTime() + Math.random() * 1000);
                    }}
                    layout="vertical"
                  >
                    <Splitter.Panel
                      size={logViewSize[0]}
                      defaultSize="100%"
                      collapsible={{
                        start: true,
                        end: true,
                      }}
                    >
                      <BaseEditor
                        ref={editorRef}
                        customTheme={customTheme}
                        doResize={doResize}
                        readOnly={false}
                        scriptPrefixStr={localMixScriptNode?.scriptPrefixStr}
                        scriptSuffixStr={localMixScriptNode?.scriptSuffixStr}
                        value={codeEditorValue}
                        language={
                          mixScriptNode?.language
                            ? mixScriptNode?.language
                            : "typescript"
                        }
                        containerId={"baseEditorView"}
                        varArray={varArray}
                        funArray={funArray}
                        extendCustomCompletions={extendCustomCompletions}
                        onChange={(value) => {
                          setCodeEditorValue(value);
                        }}
                      />
                    </Splitter.Panel>
                    <Splitter.Panel
                      size={logViewSize[1]}
                      defaultSize="0"
                      collapsible={{
                        start: true,
                        end: true,
                      }}
                    >
                      <Row className={"bg-blue-50"} align={"top"}>
                        <Col span={20}>操作日志</Col>
                        <Col span={4} className={"text-right"}>
                          <Button
                            onClick={clearLogs}
                            icon={<DeleteOutlined />}
                            shape={"circle"}
                          ></Button>
                          <Button
                            onClick={closeLogView}
                            icon={<CloseOutlined />}
                            shape={"circle"}
                          ></Button>
                        </Col>
                      </Row>
                      <div
                        className={"overflow-auto p-2"}
                        style={{ height: "85%" }}
                      >
                        {logs?.length === 0 ? (
                          <Empty description={"暂无日志"} />
                        ) : (
                          logs.map((entry) => (
                            <Collapse
                              accordion
                              defaultActiveKey={["1"]}
                              items={[
                                {
                                  key: "1",
                                  label: (
                                    <div>
                                      <span className={"text-blue-500"}>
                                        {new Date(
                                          entry?.timestamp
                                        )?.toLocaleString()}
                                      </span>
                                      <span className={"text-red-500 ml-2"}>
                                        【{entry?.type}】
                                      </span>
                                    </div>
                                  ),
                                  children: (
                                    <pre style={{ whiteSpace: "pre-wrap" }}>
                                      {entry?.message}
                                    </pre>
                                  ),
                                },
                              ]}
                            />
                          ))
                        )}
                      </div>
                    </Splitter.Panel>
                  </Splitter>
                </Splitter.Panel>
              </Splitter>
            </Splitter.Panel>
            <Splitter.Panel
              collapsible={{
                start: true,
                end: true,
              }}
              defaultSize="0"
              min="0"
              max="100%"
              size={configViewSize[1]}
            >
              <Collapse
                defaultActiveKey={["1", "2"]}
                expandIconPosition={"end"}
                items={cofigViewItems}
              />
            </Splitter.Panel>
          </Splitter>
        </div>
      </Modal>
    </>
  );
}

export default CommonCodeEditor;
