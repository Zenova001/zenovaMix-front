import {
  ArrowLeftOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  CloseOutlined,
  FunctionOutlined,
  PlusOutlined,
  QuestionOutlined,
  ScheduleOutlined,
  UnorderedListOutlined,
} from "@ant-design/icons";
import {
  Button,
  Card,
  Col,
  Collapse,
  CollapseProps,
  Drawer,
  Row,
  Space,
  Splitter,
  Tree,
  TreeDataNode,
} from "antd";
import Search from "antd/es/input/Search";
import React, { useEffect, useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import BaseEditor from "../BaseEditor";

export interface JsCodeEditorProps {
  code: string;
}
function JsCodeEditor(jsCeProps: any) {
  // 添加状态管理
  const [open, setOpen] = React.useState(false);
  const showDrawer = () => {
    setOpen(true);
  };
  const onClose = () => {
    setOpen(false);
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
    if (logViewSize[0] === "0" || logViewSize[0] === 0) {
      setShowLogView(true);
    } else {
      setShowLogView(false);
    }
  }, [logViewSize]);

  // 父组件中使用
  const editorRef = useRef<React.ElementRef<typeof BaseEditor>>(null);
  // 调用子组件方法，插入内容到光标处
  const insertContentOnEditorCursor = (content: string) => {
    if (editorRef.current) {
      editorRef.current?.insertContentOnEditorCursor(content);
    }
  };

  const testCode = `/***Cm-OnlyReadCode-START***/
/***Cm-OnlyReadCode-Title#测试只读代码块-代码前缀***/


testCode


/***Cm-OnlyReadCode-END***/`;
  const [codeEditorValue, setCodeEditorValue] = useState(testCode);
  const [doResize, setDoResize] = useState(
    new Date().getTime() + Math.random() * 1000
  );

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

  const text = (
    <p style={{ paddingInlineStart: 24 }}>
      A dog is a type of domesticated animal. Known for its loyalty and
      faithfulness, it can be found as a welcome guest in many households across
      the world.
    </p>
  );

  const data = [
    {
      title: "Ant Design Title 1",
    },
    {
      title: "Ant Design Title 2",
    },
    {
      title: "Ant Design Title 3",
    },
    {
      title: "Ant Design Title 4",
    },
  ];

  const treeData: TreeDataNode[] = [
    {
      title: "parent 1",
      key: "0-0",
      children: [
        {
          title: "parent 1-0",
          key: "0-0-0",
          disabled: true,
          children: [
            {
              title: "leaf",
              key: "0-0-0-0",
              disableCheckbox: true,
            },
            {
              title: "leaf",
              key: "0-0-0-1",
            },
          ],
        },
        {
          title: "parent 1-1",
          key: "0-0-1",
          children: [
            {
              title: <span style={{ color: "#1677ff" }}>sss</span>,
              key: "0-0-1-0",
            },
          ],
        },
      ],
    },
  ];

  const [expandedKeys, setExpandedKeys] = useState<React.Key[]>([]);
  const onExpand = (newExpandedKeys: React.Key[]) => {
    setExpandedKeys(newExpandedKeys);
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    // const newExpandedKeys = dataList
    //     .map((item) => {
    //         if (item.title.includes(value)) {
    //             return getParentKey(item.key, defaultData);
    //         }
    //         return null;
    //     })
    //     .filter((item, i, self): item is React.Key => !!(item && self.indexOf(item) === i));
    // setExpandedKeys(newExpandedKeys);
    // setSearchValue(value);
    // setAutoExpandParent(true);
  };

  interface FormulaVarFunsViewPartAProps {
    items: CollapseProps["items"];
  }
  const FormulaVarFunsViewPartA = ({ items }: FormulaVarFunsViewPartAProps) => (
    <Collapse items={items} bordered={false} defaultActiveKey={["1"]} />
  );

  // const FormulaVarFunsViewPartB = (dataSource:any[])=>(
  //     <List
  //         itemLayout="horizontal"
  //         dataSource={dataSource}
  //         renderItem={(item, index) => (
  //             <List.Item>
  //                 <List.Item.Meta
  //                     avatar={<Avatar src={`https://api.dicebear.com/7.x/miniavs/svg?seed=${index}`} />}
  //                     title={<a href="https://ant.design">{item.title}</a>}
  //                     description="Ant Design, a design language for background applications, is refined by Ant UED Team"
  //                 />
  //             </List.Item>
  //         )}
  //     />
  // );

  interface FormulaVarFunsTreeNode<
    title extends string | React.ReactNode,
    key extends string | number
  > {
    title: title;
    key?: key;
    children?: FormulaVarFunsTreeNode<title, key>[];
    isAsCategoryLayer?: boolean;
  }

  const processFormulaVarFunsTreeData = (
    treeNodeList: FormulaVarFunsTreeNode<
      string | React.ReactNode,
      string | number
    >[],
    isAsCategoryLayer: boolean = false
  ) => {
    // 如果设置isAsCategoryLayer为true，则对这层作为类别显示层处理
    if (isAsCategoryLayer) {
      treeNodeList.forEach((treeNode) => {
        treeNode.title = (
          <Row>
            <Col span={24}>
              <a className={"text-base"}>{treeNode.title as string}</a>
            </Col>
          </Row>
        );

        if (!treeNode?.key) {
          treeNode.key = uuidv4();
        }

        if (treeNode?.children && treeNode.children.length > 0) {
          processFormulaVarFunsTreeData(treeNode.children, false);
        }
      });
    } else {
      treeNodeList.forEach((treeNode) => {
        if (treeNode?.isAsCategoryLayer && treeNode.isAsCategoryLayer) {
          treeNode.title = (
            <Row>
              <Col span={24}>
                <a className={"text-base"}></a>
              </Col>
            </Row>
          );
        } else {
          treeNode.title = (
            <Row>
              <Col span={16}>
                <a className={"text-base"}>{treeNode.title as string}</a>
              </Col>
              <Col className={"text-right"} span={8}>
                <Button shape={"circle"} icon={<QuestionOutlined />} />
                <Button
                  onClick={() => {
                    insertContentOnEditorCursor("222" + new Date().getTime());
                  }}
                  shape={"circle"}
                  icon={<PlusOutlined />}
                />
              </Col>
            </Row>
          );
        }

        if (!treeNode?.key) {
          treeNode.key = uuidv4();
        }

        if (treeNode?.children && treeNode.children.length > 0) {
          processFormulaVarFunsTreeData(treeNode.children, false);
        }
      });
    }
  };

  const convertToTreeDataNode = (
    nodes: FormulaVarFunsTreeNode<string | React.ReactNode, string | number>[]
  ): TreeDataNode[] => {
    return nodes.map((node) => ({
      title: node.title,
      key: node.key ?? uuidv4(), // 确保 key 存在
      children: node.children
        ? convertToTreeDataNode(node.children)
        : undefined,
    }));
  };

  const treeDataB: FormulaVarFunsTreeNode<React.ReactNode, string | number>[] =
    [
      {
        title: "parent 1",
        key: "0-0",
        children: [
          {
            title: "parent 1-0",
            key: "0-0-0",
            // disabled: true,
            children: [
              {
                title: "leaf",
                key: "0-0-0-0",
                // disableCheckbox: true,
              },
              {
                title: "leaf",
                key: "0-0-0-1",
              },
            ],
          },
          {
            title: "parent 1-1",
            key: "0-0-1",
            children: [
              {
                title: <span style={{ color: "#1677ff" }}>sss</span>,
                key: "0-0-1-0",
              },
            ],
          },
        ],
      },
    ];

  processFormulaVarFunsTreeData(treeDataB, true);
  const fvfsTreeData: TreeDataNode[] = convertToTreeDataNode(treeDataB); // 建议使用深拷贝，如 lodash.cloneDeep

  interface FormulaVarFunsViewPartBProps {
    dataSource: any[];

    title?: string;
    key?: string;
    children?: React.Component;
  }

  const FormulaVarFunsViewPartB = ({
    dataSource,
  }: FormulaVarFunsViewPartBProps) => (
    /*        <List
            itemLayout="horizontal"
            dataSource={dataSource}
            renderItem={(item, index) => (
                <List.Item>
                    <List.Item.Meta
                        avatar={<Avatar src={`https://api.dicebear.com/7.x/miniavs/svg?seed=${index}`} />}
                        title={
                            <Row>
                                <Col span={20}>
                                    <a href="https://ant.design">{item.label}</a>
                                </Col>
                                <Col span={4}>
                                    <Button shape={'circle'} icon={<PlusOutlined />} />
                                </Col>
                            </Row>
                        }
                        description="Ant Design, a design language for background applications, is refined by Ant UED Team Ant Design, a design language for background applications, is refined by Ant UED Team "
                    />
                </List.Item>
            )}
        />*/

    <>
      <Tree
        blockNode={true}
        onExpand={onExpand}
        expandedKeys={expandedKeys}
        autoExpandParent={true}
        treeData={fvfsTreeData}
      />
    </>
  );

  /*        <List
            itemLayout="horizontal"
            dataSource={data}
            renderItem={(item, index) => (
                <List.Item>
                    <List.Item.Meta
                        avatar={<Avatar src={`https://api.dicebear.com/7.x/miniavs/svg?seed=${index}`} />}
                        title={<a href="https://ant.design">{item.title}</a>}
                        description="Ant Design, a design language for background applications, is refined by Ant UED Team"
                    />
                </List.Item>
            )}
        />*/

  // interface FormulaVarFunsViewProps<key extends string | number , label extends string | number | HTMLElement> {
  //     key: key;
  //     label: label;
  //     dataSource:FormulaVarFunsViewPartBProps[];
  // }
  // type FormulaVarFunsViewProps<key extends string | number , label extends string | number | HTMLElement> = {
  //     key: key;
  //     label: label;
  //     // children: Record<string, typeof FormulaVarFunsViewPartB>;
  //     // children: typeof FormulaVarFunsViewPartB;
  //     dataSource:any[]
  // };
  interface FormulaVarFunsViewProps {
    items: Array<{
      key: string | number;
      label: string | number | React.ReactNode;
      dataSource: any[];
    }>;
  }
  const FormulaVarFunsView = ({ items }: FormulaVarFunsViewProps) => (
    <FormulaVarFunsViewPartA
      items={items.map((item) => ({
        ...item,
        children: <FormulaVarFunsViewPartB dataSource={item.dataSource} />,
      }))}
    />
  );

  const items: CollapseProps["items"] = [
    {
      key: "1",
      label: "变量",
      children: text,
    },
    {
      key: "2",
      label: "函数",
      children: text,
    },
  ];

  const testFormulaVarFunsViewProps: FormulaVarFunsViewProps = {
    items: [
      {
        key: "1",
        label: "变量",
        dataSource: items,
      },
      {
        key: "2",
        label: "函数",
        dataSource: items,
      },
    ],
  };

  return (
    <>
      <Button type="primary" onClick={showDrawer}>
        Open
      </Button>
      <Drawer
        placement="right"
        closable={false}
        title="Basic Drawer"
        // closable={{ 'aria-label': 'Close Button' }}
        width={"80%"}
        onClose={onClose}
        open={open}
        extra={
          <Space>
            {isShowFormulaHelper ? (
              <Button onClick={openFormulaHelper}>
                <FunctionOutlined />
                辅助公式
                <CheckCircleOutlined />
              </Button>
            ) : (
              <Button
                color="primary"
                variant="outlined"
                onClick={closeFormulaHelper}
              >
                <FunctionOutlined />
                辅助公式
                <CloseCircleOutlined />
              </Button>
            )}
            {isShowLogView ? (
              <Button color="primary" variant="outlined" onClick={closeLogView}>
                <UnorderedListOutlined />
                日志
                <CloseCircleOutlined />
              </Button>
            ) : (
              <Button onClick={openLogView}>
                <UnorderedListOutlined />
                日志
                <CheckCircleOutlined />
              </Button>
            )}
            {/*<Button onClick={onClose}><SettingOutlined />配置</Button>*/}
            <Button onClick={onClose}>
              <ScheduleOutlined />
              校验
            </Button>
            <Button onClick={onClose}>取消</Button>
            <Button onClick={onClose} type="primary">
              提交
            </Button>
          </Space>
        }
      >
        <Splitter
          onResize={(size: number[]) => setFormulaHelperSize(size)}
          style={{ boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)" }}
        >
          <Splitter.Panel
            collapsible={{ start: true, end: true, showCollapsibleIcon: true }}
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
                  showCollapsibleIcon: true,
                }}
              >
                {/*<Collapse items={items} bordered={false}  defaultActiveKey={['1']} />*/}
                <Search
                  style={{ marginBottom: 8 }}
                  placeholder="Search"
                  onChange={onChange}
                />
                <FormulaVarFunsView {...testFormulaVarFunsViewProps} />
              </Splitter.Panel>
              <Splitter.Panel
                defaultSize="0"
                collapsible={{
                  start: true,
                  end: true,
                  showCollapsibleIcon: true,
                }}
              >
                {/*<Card
                                    title={"Default size card"}
                                    extra={
                                    <Button
                                        icon={<ArrowLeftOutlined />}
                                        shape={'circle'}
                                    ></Button>} >




                                </Card>*/}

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
                    <Button icon={<PlusOutlined />} shape={"circle"}></Button>
                  </Col>
                </Row>
                <BaseEditor
                  doResize={doResize}
                  readOnly={false}
                  value={codeEditorValue}
                  language={"java"}
                  containerId={"BaseEditorView-formula"}
                  onChange={(value) => {
                    console.log("BaseEditor-onChange", value);
                    setCodeEditorValue(value);
                  }}
                />
              </Splitter.Panel>
            </Splitter>
          </Splitter.Panel>
          <Splitter.Panel
            collapsible={{ start: true, end: true, showCollapsibleIcon: true }}
            size={formulaHelperSize[1]}
          >
            <Splitter
              onResize={(size: number[]) => setLogViewSize(size)}
              layout="vertical"
            >
              <Splitter.Panel
                size={logViewSize[0]}
                defaultSize="100%"
                collapsible={{
                  start: true,
                  end: true,
                  showCollapsibleIcon: true,
                }}
              >
                <BaseEditor
                  ref={editorRef}
                  doResize={doResize}
                  readOnly={false}
                  value={codeEditorValue}
                  language={"java"}
                  containerId={"BaseEditorView"}
                  onChange={(value) => {
                    console.log("BaseEditor-onChange", value);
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
                  showCollapsibleIcon: true,
                }}
              >
                <Row className={"sticky top-1 z-10 bg-white"} align={"top"}>
                  <Col span={20}>操作日志</Col>
                  <Col span={4} className={"text-right"}>
                    <Button icon={<CloseOutlined />} shape={"circle"}></Button>
                  </Col>
                </Row>
                <Card style={{ height: "100%" }}>
                  <p>Card content</p>
                  <p>Card content</p>
                  <p>Card content</p>
                  <p>Card content</p>
                  <p>Card content</p>
                  <p>Card content</p>
                  <p>Card content</p>
                  <p>Card content</p>
                  <p>Card content</p>
                  <p>Card content</p>
                  <p>Card content</p>
                  <p>Card content</p>
                  <p>Card content</p>
                  <p>Card content</p>
                </Card>
              </Splitter.Panel>
            </Splitter>
          </Splitter.Panel>
        </Splitter>
      </Drawer>
    </>
  );
}

export default JsCodeEditor;
