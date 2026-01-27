import { PlusOutlined, QuestionOutlined } from "@ant-design/icons";
import { Button, Col, Collapse, CollapseProps, Empty, Row, Tree } from "antd";
import Search from "antd/es/input/Search";
import * as _ from "lodash";
import React, { useCallback, useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";

import {
  ContextSource,
  FormulaDefinition,
  FormulaDefinitionListDTO,
} from "../scripts/common/base";

/**
 * 变量与函数分类树节点
 */
const VarFunCategoryCollapseItems: CollapseProps["items"] = [
  {
    key: "contextSourceListRelatedVars",
    label: "上下文相关变量",
  },
  {
    key: "contextSourceListRelatedFuns",
    label: "上下文相关函数",
  },
  {
    key: "commonVars",
    label: "常用变量",
  },
  {
    key: "commonFuns",
    label: "常用函数",
  },
];

/**
 * 变量与函数分类折叠面板
 */
const VarFunCategoryCollapse = ({
  items,
  activeKey,
  setVarFunCategoryCollapseActiveKey,
}: {
  items: CollapseProps["items"];
  activeKey: string[];
  setVarFunCategoryCollapseActiveKey: (key: string[]) => void;
}) => (
  <Collapse
    items={items}
    bordered={false}
    defaultActiveKey={[
      "contextSourceListRelatedVars",
      "contextSourceListRelatedFuns",
    ]}
    activeKey={activeKey}
    onChange={(key) => setVarFunCategoryCollapseActiveKey(key)}
  />
);

interface VarFunItemTreeNode<
  title extends React.ReactNode,
  key extends string
> {
  title: title;
  key?: key;
  children?: VarFunItemTreeNode<title, key>[];
  tags?: string[]; // 标签列表，用于搜索
}

/**
 * 变量与函数分类树节点
 */
export interface VarFunItemTreeProps {
  onExpand: (expandedKeys: React.Key[], info: any) => void;
  expandedKeys: React.Key[];
  treeData: VarFunItemTreeNode<React.ReactNode, string>[];
}

const VarFunItemTree = ({
  onExpand,
  expandedKeys,
  treeData,
}: VarFunItemTreeProps) => (
  <Tree
    blockNode={true}
    onExpand={onExpand}
    expandedKeys={expandedKeys}
    autoExpandParent={true}
    treeData={treeData as any}
  />
);

interface VarFunTreeProps {
  contextSourceList: ContextSource[];
  insertContentOnEditorCursor: (content: string) => void;
  formulaDefinitionCommonVars?: FormulaDefinition[];
  formulaDefinitionCommonFuns?: FormulaDefinition[];
  setFormulaHelperValue: React.Dispatch<React.SetStateAction<string>>;
  setVarArray: React.Dispatch<React.SetStateAction<FormulaDefinition[]>>;
  setFunArray: React.Dispatch<React.SetStateAction<FormulaDefinition[]>>;
  varFunsTreeOriginalData?: Function;
}

export const VarFunTree: React.FC<VarFunTreeProps> = ({
  contextSourceList,
  insertContentOnEditorCursor,
  formulaDefinitionCommonVars,
  formulaDefinitionCommonFuns,
  setFormulaHelperValue,
  setVarArray,
  setFunArray,
  varFunsTreeOriginalData,
}) => {
  const [contextSourceListRelatedVars, setContextSourceListRelatedVars] =
    useState<VarFunItemTreeNode<React.ReactNode, string>[]>([]);
  const [contextSourceListRelatedFuns, setContextSourceListRelatedFuns] =
    useState<VarFunItemTreeNode<React.ReactNode, string>[]>([]);
  const [commonVars, setCommonVars] = useState<
    VarFunItemTreeNode<React.ReactNode, string>[]
  >([]);
  const [commonFuns, setCommonFuns] = useState<
    VarFunItemTreeNode<React.ReactNode, string>[]
  >([]);

  const [
    filteredContextSourceListRelatedVars,
    setFilteredContextSourceListRelatedVars,
  ] = useState<VarFunItemTreeNode<React.ReactNode, string>[]>([]);
  const [
    filteredContextSourceListRelatedFuns,
    setFilteredContextSourceListRelatedFuns,
  ] = useState<VarFunItemTreeNode<React.ReactNode, string>[]>([]);
  const [filteredCommonVars, setFilteredCommonVars] = useState<
    VarFunItemTreeNode<React.ReactNode, string>[]
  >([]);
  const [filteredCommonFuns, setFilteredCommonFuns] = useState<
    VarFunItemTreeNode<React.ReactNode, string>[]
  >([]);

  const [varFunCategoryCollapseActiveKey, setVarFunCategoryCollapseActiveKey] =
    useState<string[]>([]);

  // 定义返回数据的类型
  interface FormulaResponse {
    data?: {
      formulaDefinitionListDTOList?: FormulaDefinitionListDTO[];
    };
  }

  const fetchVarFunsData = async () => {
    try {
      const varFunsTreeOriginalDataResult = varFunsTreeOriginalData?.();

      let contextSourceListRelatedVars_temp: VarFunItemTreeNode<
        React.ReactNode,
        string
      >[] = [];
      let contextSourceListRelatedFuns_temp: VarFunItemTreeNode<
        React.ReactNode,
        string
      >[] = [];

      // 处理数据并更新状态
      varFunsTreeOriginalDataResult?.data?.formulaDefinitionListDTOList?.forEach(
        (formulaDefinitionListDTO: FormulaDefinitionListDTO) => {
          let varTreeViewList: VarFunItemTreeNode<React.ReactNode, string>[] =
            [];
          let funTreeViewList: VarFunItemTreeNode<React.ReactNode, string>[] =
            [];

          let varArray_temp: FormulaDefinition[] = [];
          let funArray_temp: FormulaDefinition[] = [];

          formulaDefinitionListDTO?.formulaDefinitionList.forEach(
            (formulaDefinition: FormulaDefinition, index: number) => {
              let varFunItemTreeNode_secondLevel: VarFunItemTreeNode<
                React.ReactNode,
                string
              > = {
                title: (
                  <Row>
                    <Col span={16}>
                      <a
                        className={"text-base"}
                        style={{
                          display: "-webkit-box",
                          WebkitBoxOrient: "vertical",
                          WebkitLineClamp: 1,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "normal",
                        }}
                      >
                        {formulaDefinition?.label}
                      </a>
                    </Col>
                    <Col className={"text-right"} span={8}>
                      <Button
                        onClick={() => {
                          setFormulaHelperValue(
                            formulaDefinition?.helpInfo || ""
                          );
                        }}
                        shape={"circle"}
                        icon={<QuestionOutlined />}
                      />
                      <Button
                        onClick={() => {
                          insertContentOnEditorCursor(
                            formulaDefinition?.apply || ""
                          );
                        }}
                        shape={"circle"}
                        icon={<PlusOutlined />}
                      />
                    </Col>
                  </Row>
                ),
                key: formulaDefinition?.key || uuidv4(),
                tags: [
                  formulaDefinition?.displayLabel || "",
                  formulaDefinition?.detail || "",
                  formulaDefinition?.label || "",
                  formulaDefinition?.apply || "",
                ].filter((tag) => tag !== ""), // 过滤空字符串
              };

              if (formulaDefinition?.type === "variable") {
                varTreeViewList.push(varFunItemTreeNode_secondLevel);
                varArray_temp.push(formulaDefinition);
              }
              if (formulaDefinition?.type === "function") {
                funTreeViewList.push(varFunItemTreeNode_secondLevel);
                funArray_temp.push(formulaDefinition);
              }
            }
          );

          if (varTreeViewList.length > 0) {
            let var_varFunItemTreeNode_firstLevel = {
              title: (
                <Row>
                  <Col span={24}>
                    <a className={"text-base"}>
                      {formulaDefinitionListDTO?.contextSource?.sourceName}
                    </a>
                  </Col>
                </Row>
              ),
              key:
                formulaDefinitionListDTO?.contextSource?.sourceId || uuidv4(),
              tags: [formulaDefinitionListDTO?.contextSource?.sourceName || ""],
              children: varTreeViewList,
            };
            contextSourceListRelatedVars_temp.push(
              var_varFunItemTreeNode_firstLevel
            );

            setVarArray((oldVarArray) => [...oldVarArray, ...varArray_temp]);
          }

          if (funTreeViewList.length > 0) {
            let fun_varFunItemTreeNode_firstLevel = {
              title: (
                <Row>
                  <Col span={24}>
                    <a className={"text-base"}>
                      {formulaDefinitionListDTO?.contextSource?.sourceName}
                    </a>
                  </Col>
                </Row>
              ),
              key:
                formulaDefinitionListDTO?.contextSource?.sourceId || uuidv4(),
              tags: [formulaDefinitionListDTO?.contextSource?.sourceName || ""],
              children: funTreeViewList,
            };
            contextSourceListRelatedFuns_temp.push(
              fun_varFunItemTreeNode_firstLevel
            );

            setFunArray((oldFunArray) => [...oldFunArray, ...funArray_temp]);
          }
        }
      );

      setContextSourceListRelatedVars(contextSourceListRelatedVars_temp);
      setContextSourceListRelatedFuns(contextSourceListRelatedFuns_temp);

      // 初始化过滤数据
      setFilteredContextSourceListRelatedVars(
        contextSourceListRelatedVars_temp
      );
      setFilteredContextSourceListRelatedFuns(
        contextSourceListRelatedFuns_temp
      );
    } catch (error) {
      console.error("Error fetching formula definitions:", error);
    }
  };

  useEffect(() => {
    fetchVarFunsData();
  }, [contextSourceList]);

  const [expandedKeys, setExpandedKeys] = useState<React.Key[]>([]);
  const [searchValue, setSearchValue] = useState("");

  const onExpand = (newExpandedKeys: React.Key[]) => {
    setExpandedKeys(newExpandedKeys);
  };

  // 过滤数据的函数
  const filterTreeData = (
    data: VarFunItemTreeNode<React.ReactNode, string>[],
    search: string
  ) => {
    if (!search) {
      return data;
    }

    return data
      .map((item) => {
        // 检查第一层节点是否匹配
        const isItemMatch = item.tags?.some((tag) =>
          tag.toLowerCase().includes(search.toLowerCase())
        );

        // 过滤子节点
        const filteredChildren =
          item.children?.filter((child) => {
            return child.tags?.some((tag) =>
              tag.toLowerCase().includes(search.toLowerCase())
            );
          }) || [];

        // 如果节点本身匹配或有匹配的子节点，则保留该节点
        if (isItemMatch || filteredChildren.length > 0) {
          return {
            ...item,
            children: filteredChildren,
          };
        }

        return null;
      })
      .filter((item) => item !== null) as VarFunItemTreeNode<
      React.ReactNode,
      string
    >[];
  };

  // 使用 useCallback 包装 onChange 函数
  const onChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const { value } = e.target;
      setSearchValue(value);

      let varFunCategoryCollapseActiveKeyTemp: string[] = [];
      if (value) {
        const filteredContextSourceListRelatedVars = filterTreeData(
          contextSourceListRelatedVars,
          value
        );
        if (filteredContextSourceListRelatedVars.length > 0) {
          varFunCategoryCollapseActiveKeyTemp.push(
            "contextSourceListRelatedVars"
          );
        }
        setFilteredContextSourceListRelatedVars(
          filteredContextSourceListRelatedVars
        );

        const filteredContextSourceListRelatedFuns = filterTreeData(
          contextSourceListRelatedFuns,
          value
        );
        if (filteredContextSourceListRelatedFuns.length > 0) {
          varFunCategoryCollapseActiveKeyTemp.push(
            "contextSourceListRelatedFuns"
          );
        }
        setFilteredContextSourceListRelatedFuns(
          filteredContextSourceListRelatedFuns
        );

        const filteredCommonVars = filterTreeData(commonVars, value);
        if (filteredCommonVars.length > 0) {
          varFunCategoryCollapseActiveKeyTemp.push("commonVars");
        }
        setFilteredCommonVars(filteredCommonVars);

        const filteredCommonFuns = filterTreeData(commonFuns, value);
        if (filteredCommonFuns.length > 0) {
          varFunCategoryCollapseActiveKeyTemp.push("commonFuns");
        }
        setFilteredCommonFuns(filteredCommonFuns);
      } else {
        // 没有搜索内容时显示全部数据
        setFilteredContextSourceListRelatedVars(contextSourceListRelatedVars);
        setFilteredContextSourceListRelatedFuns(contextSourceListRelatedFuns);
        setFilteredCommonVars(commonVars);
        setFilteredCommonFuns(commonFuns);

        varFunCategoryCollapseActiveKeyTemp = [
          "contextSourceListRelatedVars",
          "contextSourceListRelatedFuns",
          "commonVars",
          "commonFuns",
        ];
      }

      setVarFunCategoryCollapseActiveKey(varFunCategoryCollapseActiveKeyTemp);
    },
    [
      contextSourceListRelatedVars,
      contextSourceListRelatedFuns,
      commonVars,
      commonFuns,
    ]
  );

  // 创建防抖函数
  const debouncedOnChange = useCallback(_.debounce(onChange, 500), [onChange]);

  const processTreeData = (
    item: NonNullable<CollapseProps["items"]>[number]
  ) => {
    if (item.key === "contextSourceListRelatedVars") {
      return filteredContextSourceListRelatedVars;
    } else if (item.key === "contextSourceListRelatedFuns") {
      return filteredContextSourceListRelatedFuns;
    } else if (item.key === "commonVars") {
      return filteredCommonVars;
    } else if (item.key === "commonFuns") {
      return filteredCommonFuns;
    } else {
      return [];
    }
  };

  /**
   * 树形变量或函数视图
   * @param item
   */
  const varFunItemTreeView = (
    item: NonNullable<CollapseProps["items"]>[number]
  ) => {
    const treeData = processTreeData(item);
    if (treeData?.length > 0) {
      return (
        <VarFunItemTree
          onExpand={onExpand}
          expandedKeys={expandedKeys}
          treeData={treeData}
        />
      );
    } else {
      return <Empty description={"暂无相关变量或函数"} />;
    }
  };

  return (
    <>
      <Search
        style={{ marginBottom: 8 }}
        placeholder="Search"
        onChange={debouncedOnChange}
      />
      <VarFunCategoryCollapse
        activeKey={varFunCategoryCollapseActiveKey}
        setVarFunCategoryCollapseActiveKey={setVarFunCategoryCollapseActiveKey}
        items={VarFunCategoryCollapseItems.map((item) => ({
          ...item,
          children: varFunItemTreeView(item),
        }))}
      />
    </>
  );
};
