import MyIcon from "@/components/MyIcon";
import {
  Button,
  Card,
  Col,
  Collapse,
  Empty,
  Form,
  Input,
  Layout,
  notification,
  Pagination,
  Radio,
  Row,
  Select,
  TableColumnsType,
  TableProps,
  Tag,
} from "antd";
import Checkbox, { CheckboxGroupProps } from "antd/es/checkbox";
import Search from "antd/es/input/Search";
import Sider from "antd/es/layout/Sider";
import { Content, Footer } from "antd/es/layout/layout";
import Modal from "antd/es/modal/Modal";
import React, { useEffect, useState } from "react";
import { DebounceSelect } from "../../CustomComponent/widgets/DebounceSelect";
import FilterConditionModal from "../../FilterConditions/views/FilterConditionModal";
import { ContextSource, FilterCondition } from "../scripts/common/base";
import { getContextFormulas } from "../scripts/formula/java/alovaProcessFormula";
import ModalInputValues, {
  ModalInputValuesProps,
} from "../widgets/ModalInputValues";
import { DependencyCallbackFunction } from "./extend/CommonCodeEditor";

interface DataType {
  key: React.Key;
  formulaName: string; // 公式名称
  formulaType: string;
  language: string; // 语言
  componentConfig: ModalInputValuesProps | null; // 组件配置
  completionConfig: string | any; // 补全配置
}

const columns: TableColumnsType<DataType> = [
  {
    title: "名称",
    dataIndex: "formulaName",
    minWidth: 150,
    fixed: "left",
    render: (formulaName: string) => {
      const presetColors = [
        "blue",
        "purple",
        "cyan",
        "green",
        "magenta",
        "red",
        "volcano",
        "orange",
        "gold",
        "lime",
      ];
      const color =
        presetColors[Math.floor(Math.random() * presetColors.length)];
      return <Tag color={color}>{formulaName}</Tag>;
    },
  },
  {
    title: "来源类名路径（class）",
    dataIndex: "formulaType",
    minWidth: 200,
    render: (value: string, record: DataType, index: number) => {
      if (value === "function") {
        return <span className={"text-blue-500"}>{"函数"}</span>;
      } else if (value === "variable") {
        return <span className={"text-green-500"}>{"函数"}</span>;
      } else if (value === "commonScrpit") {
        return <span className={"text-yellow-500"}>{"脚本"}</span>;
      }
    },
  },
  {
    title: "来源引用路径（import）",
    dataIndex: "language",
    minWidth: 200,
    render: (value: string) => {
      if (value === "javascript") {
        return (
          <div>
            <MyIcon iconName="icon-javascript" />
            <span className={"text-blue-500 ml-1"}>{value}</span>
          </div>
        );
      } else if (value === "java") {
        return (
          <div>
            <MyIcon iconName="icon-java" />
            <span className={"text-blue-500 ml-1"}>{value}</span>
          </div>
        );
      } else if (value === "typescript") {
        return (
          <div>
            <MyIcon iconName="nova-ts" />
            <span className={"text-blue-500 ml-1"}>{value}</span>
          </div>
        );
      } else if (value === "tsx") {
        return (
          <div>
            <MyIcon iconName="nova-FileTsx" />
            <span className={"text-blue-500 ml-1"}>{value}</span>
          </div>
        );
      } else if (value === "html") {
        return (
          <div>
            <MyIcon iconName="nova-html" />
            <span className={"text-blue-500 ml-1"}>{value}</span>
          </div>
        );
      }
    },
  },
  {
    title: "组件配置",
    dataIndex: "componentConfig",
    minWidth: 200,
    render: (componentConfig: ModalInputValuesProps) => {
      if (componentConfig) {
        return <ModalInputValues {...componentConfig} />;
      } else {
        return <span className={"text-gray-500"}>无</span>;
      }
    },
  },
  {
    title: "补全配置",
    dataIndex: "completionConfig",
    minWidth: 500,
    render: (completionConfig: any) => {
      if (completionConfig) {
        return (
          <Collapse
            accordion
            items={[
              {
                key: "1",
                label: (
                  <span>
                    {completionConfig?.info +
                      "【" +
                      (completionConfig?.displayLabel || "效果展示") +
                      "】"}
                  </span>
                ),
                children: <pre>{completionConfig?.apply}</pre>,
              },
            ]}
          />
        );
      } else {
        return <span className={"text-gray-500"}>无</span>;
      }
    },
  },
  {
    title: "操作",
    // dataIndex: 'completionConfig',
    minWidth: 100,
    fixed: "right",
    render: () => {
      return (
        <>
          <Button color="primary" variant="link">
            编辑
          </Button>
          <Button color="danger" variant="link">
            删除
          </Button>
        </>
      );
    },
  },
];

const data: DataType[] = [
  {
    key: "1",
    formulaName: "John Brown",
    formulaType: "function",
    language: "javascript",
    componentConfig: {
      pluginKey: "getUserInfoByWorkNoOrName",
      pluginName: "获取人员信息",
      components: [
        {
          componentKey: "aaa",
          componentType: "Input",
          componentName: "username",
          componentLabel: "用户名",
          componentProps: {
            placeholder: "请输入用户名",
          },
          componentFormItemProps: {
            rules: [{ required: true, message: "请选择选项" }],
          },
        },
        {
          componentKey: "bbb",
          componentType: "Select",
          componentName: "options",
          componentLabel: "选项",
          componentProps: {
            options: [
              { label: "选项1", value: "1" },
              { label: "选项2", value: "2" },
            ],
          },
        },
        {
          componentKey: "ccc",
          componentType: "DatePicker",
          componentName: "date",
          componentLabel: "日期",
          componentProps: {
            placeholder: "请选择日期",
            format: "YYYY-MM-DD",
            showTime: true,
          },
        },
      ],
    },
    completionConfig: {
      language: "java",
      scope: "*",
      key: "method-comment",
      label: "$java-method-comment",
      displayLabel: "Method Comment",
      type: "text",
      info: "方法注释模板",
      detail: "Java方法注释模板",
      apply:
        "/**\n * ${methodDescription}\n * \n * @param ${paramName} ${paramDescription}\n * @return ${returnDescription}\n * @throws ${exceptionType} ${exceptionDescription}\n */",
      helpInfo: "Java方法注释模板",
    },
  },
  {
    key: "2",
    formulaName: "Jim Green",
    formulaType: "variable",
    language: "tsx",
    componentConfig: null,
    completionConfig: null,
  },
  {
    key: "3",
    formulaName: "Joe Black",
    formulaType: "commonScrpit",
    language: "typescript",
    componentConfig: null,
    completionConfig: null,
  },
  {
    key: "4",
    formulaName: "Disabled User",
    formulaType: "function",
    language: "java",
    componentConfig: null,
    completionConfig: null,
  },
  {
    key: "5",
    formulaName: "Disabled User",
    formulaType: "function",
    language: "html",
    componentConfig: null,
    completionConfig: null,
  },
];

// rowSelection object indicates the need for row selection
const rowSelection: TableProps<DataType>["rowSelection"] = {
  onChange: (selectedRowKeys: React.Key[], selectedRows: DataType[]) => {
    console.log(
      `selectedRowKeys: ${selectedRowKeys}`,
      "selectedRows: ",
      selectedRows
    );
  },
  getCheckboxProps: (record: DataType) => ({
    disabled: record.formulaName === "Disabled User", // Column configuration not to be checked
    name: record.formulaName,
  }),
};

function geContextSourceListFromBackend() {
  const contextSourceList: ContextSource[] = [];
  getContextFormulas(contextSourceList);
}

const siderStyle: React.CSSProperties = {
  // overflow: 'auto',
  // height: '70vh',
  // position: 'sticky',
  insetInlineStart: 0,
  top: 0,
  bottom: 0,
  scrollbarWidth: "thin",
  scrollbarGutter: "stable",
  border: "1px solid rgba(0,0,0,0.1)",
  // background: 'rgba(243,243,243,0.01)',
};

interface OriginalContextSource {
  id?: number;

  objectName?: string; // 自定义对象（CustomObject）名称
  dataName?: string; // 自定义对象实例（CoBaseInstance）名称
  processTemplateName?: string; // 流程模板（ApprovalProcessTemplate）名称
  processName?: string; // 流程实例（ApprovalProcessInstance）名称

  tableName?: string; // 自定义对象（CustomObject）的属性

  description?: string;

  serialNumber?: string;

  currentNodeTip?: string;
}

// interface ApiResponse<T> {
//     data: T;
//     status: number;
//     message?: string;
// }

interface ContextSourceConfigProps {
  language: string;
  staticContextSourceList?: ContextSource[];
  currentContextSourceList?: ContextSource[];
  setCurrentContextSourceList?: React.Dispatch<
    React.SetStateAction<ContextSource[]>
  >;
  dependencyCallbackFunction?: DependencyCallbackFunction;
}

export const ContextSourceConfig: React.FC<ContextSourceConfigProps> = ({
  language,
  staticContextSourceList,
  currentContextSourceList,
  setCurrentContextSourceList,
  dependencyCallbackFunction,
}) => {
  const defaultPageSize = 3;

  // 分页结果总数
  const [total, setTotal] = useState(0);

  // 当前页码
  const [currentPage, setCurrentPage] = useState(1);

  // 当前上下文源类型
  const [currentContextSourceType, setCurrentContextSourceType] =
    useState<string>("CustomObject");

  // 当前动态上下文源列表
  const [currentDynamicContextSourceList, setCurrentDynamicContextSourceList] =
    useState<OriginalContextSource[]>([]);

  // 当前静态上下文源列表
  const [currentStaticContextSourceList, setCurrentStaticContextSourceList] =
    useState<OriginalContextSource[]>([]);

  // 静态上下文源列表过滤关键词
  const [
    filterStaticContextSourceListKeyWord,
    setFilterStaticContextSourceListKeyWord,
  ] = useState<string>("");

  // 当前过滤条件列表
  const [currentFilterConditionList, setCurrentFilterConditionList] = useState<
    FilterCondition[]
  >([]);

  // 获取自定义对象列表
  const changeDynamicContextSourceList = (
    filterConditionList: FilterCondition[]
  ) => {
    if (language === "java" && currentContextSourceType === "CustomObject") {
      if (
        dependencyCallbackFunction?.getCustomObjectPageInfoByFilterConditions
      ) {
        dependencyCallbackFunction
          .getCustomObjectPageInfoByFilterConditions({
            page: currentPage,
            size: defaultPageSize,
            filterConditionList: filterConditionList,
          })
          .then((response: any) => {
            setTotal(response?.data?.total ?? 0);
            const list = response?.data?.list as OriginalContextSource[];
            console.log("CustomObjectList", response?.data?.list);
            setCurrentDynamicContextSourceList(list);
          });
      } else {
        notification.warning({
          message: "获取上下文资源受限",
          description: "没有配置获取上下文资源的函数！",
          placement: "topRight",
          duration: 3,
        });

        // getCustomObjectPageInfoByFilterConditions({
        //   page: currentPage,
        //   size: defaultPageSize,
        //   filterConditionList: filterConditionList,
        // }).then((response: any) => {
        //   setTotal(response?.data?.total ?? 0);
        //   const list = response?.data?.list as OriginalContextSource[];
        //   console.log("CustomObjectList", response?.data?.list);
        //   setCurrentDynamicContextSourceList(list);
        // });
      }
    } else if (
      language === "java" &&
      currentContextSourceType === "CoBaseInstance"
    ) {
      if (
        dependencyCallbackFunction?.getCoBaseInstancePageInfoByFilterConditions
      ) {
        dependencyCallbackFunction
          .getCoBaseInstancePageInfoByFilterConditions({
            page: currentPage,
            size: defaultPageSize,
            filterConditionList: filterConditionList,
          })
          .then((response: any) => {
            setTotal(response?.data?.total ?? 0);
            const list = response?.data?.list as OriginalContextSource[];
            setCurrentDynamicContextSourceList(list);
          });
      } else {
        notification.warning({
          message: "获取上下文资源受限",
          description: "没有配置获取上下文资源的函数！",
          placement: "topRight",
          duration: 3,
        });
      }
    } else if (
      language === "java" &&
      currentContextSourceType === "ApprovalProcessTemplate"
    ) {
      if (
        dependencyCallbackFunction?.getApprovalProcessTemplatePageInfoByFilterConditions
      ) {
        dependencyCallbackFunction
          .getApprovalProcessTemplatePageInfoByFilterConditions({
            page: currentPage,
            size: defaultPageSize,
            filterConditionList: filterConditionList,
          })
          .then((response: any) => {
            setTotal(response?.data?.total ?? 0);
            const list = response?.data?.list as OriginalContextSource[];
            setCurrentDynamicContextSourceList(list);
          });
      } else {
        notification.warning({
          message: "获取上下文资源受限",
          description: "没有配置获取上下文资源的函数！",
          placement: "topRight",
          duration: 3,
        });
        // getApprovalProcessTemplatePageInfoByFilterConditions({
        //   page: currentPage,
        //   size: defaultPageSize,
        //   filterConditionList: filterConditionList,
        // }).then((response) => {
        //   setTotal(response?.data?.total ?? 0);
        //   const list = response?.data?.list as OriginalContextSource[];
        //   setCurrentDynamicContextSourceList(list);
        // });
      }
    } else if (
      language === "java" &&
      currentContextSourceType === "ApprovalProcessInstance"
    ) {
      if (
        dependencyCallbackFunction?.getApprovalProcessInstancePageInfoByFilterConditions
      ) {
        dependencyCallbackFunction
          .getApprovalProcessInstancePageInfoByFilterConditions({
            page: currentPage,
            size: defaultPageSize,
            filterConditionList: filterConditionList,
          })
          .then((response: any) => {
            setTotal(response?.data?.total ?? 0);
            const list = response?.data?.list as OriginalContextSource[];
            setCurrentDynamicContextSourceList(list);
          });
      } else {
        notification.warning({
          message: "获取上下文资源受限",
          description: "没有配置获取上下文资源的函数！",
          placement: "topRight",
          duration: 3,
        });
      }
    }
  };

  const changeStaticContextSourceList = (
    currentPageNum: number,
    keyWord: string
  ) => {
    // 过滤出匹配关键词的项目
    let filteredList = staticContextSourceList || [];

    if (keyWord) {
      filteredList =
        staticContextSourceList?.filter((item) =>
          item.sourceName?.toLowerCase().includes(keyWord)
        ) || [];
    }

    // 计算总记录数
    setTotal(filteredList.length);

    // 计算当前页的数据起始索引
    const startIndex = (currentPageNum - 1) * defaultPageSize;
    // 计算当前页的数据结束索引
    const endIndex = Math.min(
      startIndex + defaultPageSize,
      filteredList.length
    );

    // 获取当前页的数据
    const paginatedList = filteredList.slice(startIndex, endIndex);

    // 设置当前静态上下文源列表
    setCurrentStaticContextSourceList(paginatedList as OriginalContextSource[]);
  };

  useEffect(() => {
    return () => {
      // 组件销毁时取消请求
      setCurrentPage(1);
      changeDynamicContextSourceList([]);
      changeStaticContextSourceList(1, filterStaticContextSourceListKeyWord);
    };
  }, []);

  // 当前选中的ContextSource对话框
  const [isCurrentContextSourceModalOpen, setIsCurrentContextSourceModalOpen] =
    useState(false);
  const showCurrentContextSourceModal = (contextSource: ContextSource) => {
    setCurrentContextSource(contextSource);
    setIsCurrentContextSourceModalOpen(true);
  };
  const handleCurrentContextSourceModalOk = () => {
    setIsCurrentContextSourceModalOpen(false);
  };
  const handleCurrentContextSourceModalCancel = () => {
    setIsCurrentContextSourceModalOpen(false);
  };

  // 当前选中的ContextSource类型对话框
  const [
    isCurrentContextSourceTypeModalOpen,
    setIsCurrentContextSourceTypeModalOpen,
  ] = useState(false);
  const showCurrentContextSourceTypeModal = () => {
    setIsCurrentContextSourceTypeModalOpen(true);
  };
  const handleCurrentContextSourceTypeModalOk = () => {
    setIsCurrentContextSourceTypeModalOpen(false);

    // 重新加载当前页
    setCurrentPage(1);
    changeDynamicContextSourceList([]);
  };
  const handleCurrentContextSourceTypeModalCancel = () => {
    setIsCurrentContextSourceTypeModalOpen(false);
  };

  // 当前过滤条件对话框
  const [isFilterConditionModalOpen, setIsFilterConditionModalOpen] =
    useState(false);
  const showFilterConditionModal = () => {
    setIsFilterConditionModalOpen(true);
  };
  const handleFilterConditionModalConfirm = () => {
    setIsFilterConditionModalOpen(false);
  };
  const handleFilterConditionModalCancel = () => {
    setIsFilterConditionModalOpen(false);
  };

  // 当前选中的上下文
  const [currentContextSource, setCurrentContextSource] =
    useState<ContextSource>();

  // 常用单选框选项
  const commonRadioOptions: CheckboxGroupProps<boolean>["options"] = [
    { label: "是", value: true, className: "label-1" },
    { label: "否", value: false, className: "label-2" },
  ];

  const fetchCoFormViewOptions = async (search: any): Promise<any> => {
    try {
      if (dependencyCallbackFunction?.getCoFormViewPageInfoByFilterConditions) {
        const response =
          await dependencyCallbackFunction?.getCoFormViewPageInfoByFilterConditions(
            search
          );
        // 根据实际结构提取数组部分
        return Array.isArray(response)
          ? response
          : (response as any)?.list ?? [];
      }
    } catch (error) {
      console.error("获取选项失败:", error);
      return [];
    }
  };

  const getSourceClassBySourceType = () => {
    if (language === "java" && currentContextSourceType === "CustomObject") {
      return "com.xz.jc.products.object.entity.CustomObject";
    } else if (
      language === "java" &&
      currentContextSourceType === "CoBaseInstance"
    ) {
      return "com.xz.jc.products.object.entity.CoBaseInstance";
    } else if (
      language === "java" &&
      currentContextSourceType === "ApprovalProcessTemplate"
    ) {
      return "com.xz.jc.products.process.entity.ApprovalProcessTemplate";
    } else if (
      language === "java" &&
      currentContextSourceType === "ApprovalProcessInstance"
    ) {
      return "com.xz.jc.products.process.entity.ApprovalProcessInstance";
    } else if (
      language === "java" &&
      currentContextSourceType === "MixScriptChain"
    ) {
      return "com.xz.jc.products.script.entity.MixScriptChain";
    }
    return "";
  };

  const getSourceTypeNameBySourceClass = (sourceClass: string) => {
    if (
      language === "java" &&
      sourceClass === "com.xz.jc.products.object.entity.CustomObject"
    ) {
      return "自定义对象";
    } else if (
      language === "java" &&
      sourceClass === "com.xz.jc.products.object.entity.CoBaseInstance"
    ) {
      return "自定义对象实例";
    } else if (
      language === "java" &&
      sourceClass ===
        "com.xz.jc.products.process.entity.ApprovalProcessTemplate"
    ) {
      return "审批流程模板";
    } else if (
      language === "java" &&
      sourceClass ===
        "com.xz.jc.products.process.entity.ApprovalProcessInstance"
    ) {
      return "审批流程实例";
    } else if (
      language === "java" &&
      sourceClass === "com.xz.jc.products.script.entity.MixScriptChain"
    ) {
      return "混合脚本链";
    }
    return "";
  };

  const isContextSource = (obj: any): obj is ContextSource => {
    return (
      obj && typeof obj === "object" && "sourceName" in obj && "sourceId" in obj
    );
  };

  const isOriginalContextSource = (obj: any): obj is OriginalContextSource => {
    return (
      obj &&
      typeof obj === "object" &&
      ("objectName" in obj ||
        "dataName" in obj ||
        "processTemplateName" in obj ||
        "processName" in obj)
    );
  };

  const processCurrentContextSourceList = (
    checked: boolean,
    originalContextSource: OriginalContextSource | ContextSource
  ) => {
    console.log(
      "processCurrentContextSourceList",
      checked,
      originalContextSource
    );
    const contextSource: ContextSource = {
      tenantId: 12345678,
      sourceName: isOriginalContextSource(originalContextSource)
        ? (originalContextSource?.objectName ||
            originalContextSource?.dataName ||
            originalContextSource?.processTemplateName ||
            originalContextSource?.processName) + ""
        : originalContextSource?.sourceName,
      sourceClass: getSourceClassBySourceType() + "",
      sourceInstanceTable: isOriginalContextSource(originalContextSource)
        ? originalContextSource?.tableName + ""
        : originalContextSource?.sourceInstanceTable,
      sourceId: isOriginalContextSource(originalContextSource)
        ? originalContextSource?.id + ""
        : originalContextSource?.sourceId,
      sourcePath: "",
      sourceObject: {},
      isTemplateToInstance: true,
      isTemplateDefinitionInstanceFormula: true,
    };
    if (checked) {
      // setCurrentContextSourceList([...currentContextSourceList, contextSource]);
      setCurrentContextSourceList?.((prev) => [...(prev || []), contextSource]);
    } else {
      // setCurrentContextSourceList(currentContextSourceList.filter((item: ContextSource) => item?.sourceId !== contextSource?.sourceId));
      setCurrentContextSourceList?.((prev) =>
        (prev || []).filter(
          (item: ContextSource) => item?.sourceId !== contextSource?.sourceId
        )
      );
    }
  };

  const currentContextSourceCategoryDefaultValue = () => {
    if (language === "java") {
      return "DynamicContextSource";
    }
    return "StaticContextSource";
  };

  const [currentContextSourceCategory, setCurrentContextSourceCategory] =
    useState("StaticContextSource");

  const contextSourceListView = (
    contextSourceList: OriginalContextSource[] | ContextSource[]
  ) => {
    if (!contextSourceList || contextSourceList.length === 0) {
      return []; // 返回空数组而不是 void
    }

    return contextSourceList?.map(
      (
        contextSourceItem: OriginalContextSource | ContextSource,
        index: number
      ) => {
        return (
          <Col span={6}>
            <Card
              title={
                <Row>
                  <Col span={12}>
                    {isOriginalContextSource(contextSourceItem) ? (
                      <span className={"text-lg font-bold"}>
                        {contextSourceItem?.objectName ||
                          contextSourceItem?.dataName ||
                          contextSourceItem?.processTemplateName ||
                          contextSourceItem?.processName}
                      </span>
                    ) : (
                      <span className={"text-lg font-bold"}>
                        {contextSourceItem?.sourceName}
                      </span>
                    )}
                  </Col>
                  <Col span={12} className="text-right">
                    <Checkbox
                      className={"ml-2"}
                      checked={currentContextSourceList?.some(
                        (item: ContextSource) =>
                          isOriginalContextSource(contextSourceItem)
                            ? contextSourceItem?.id != null &&
                              item?.sourceId === contextSourceItem?.id + ""
                            : contextSourceItem?.sourceId != null &&
                              item?.sourceId ===
                                contextSourceItem?.sourceId + ""
                      )}
                      onChange={(e) => {
                        console.log("onChange", e.target.checked);
                        processCurrentContextSourceList(
                          e.target.checked,
                          contextSourceItem
                        );
                      }}
                      onFocus={(e) => {}}
                      value={
                        isOriginalContextSource(contextSourceItem)
                          ? contextSourceItem?.id + ""
                          : contextSourceItem?.sourceId + ""
                      }
                    ></Checkbox>
                  </Col>
                </Row>
              } // 示例字段，请根据实际调整
              size="small"
              className="mb-2"
            >
              {/* 可添加更多展示内容 */}
              <Button variant="link" size="small" color="primary">
                <p>
                  {isOriginalContextSource(contextSourceItem)
                    ? contextSourceItem?.description ||
                      contextSourceItem?.objectName ||
                      contextSourceItem?.currentNodeTip
                    : contextSourceItem?.sourceName}
                </p>
              </Button>
            </Card>
          </Col>
        );
      }
    );
  };

  const deleteSelectedCurrentContextSource = (contextSource: ContextSource) => {
    setCurrentContextSourceList?.((prev) =>
      (prev || []).filter(
        (item: ContextSource) => item?.sourceId !== contextSource?.sourceId
      )
    );
  };

  return (
    <>
      {/*<Row className={'mb-4'}>
                <Col span={18}>
                    <span className={'text-2xl font-bold text-blue-500'}>公式管理</span>
                </Col>
                <Col span={6} className="text-right">
                    <Button >系统默认公式</Button>
                    <Button >新增公式</Button>
                </Col>
            </Row>*/}
      <Card
        title={
          /*<span className={'text-xl font-bold text-gray-500'}>上下文来源</span>*/
          <Select
            defaultValue={currentContextSourceCategoryDefaultValue()}
            value={currentContextSourceCategory}
            onChange={(value) => {
              setCurrentContextSourceCategory(value);
            }}
            style={{ width: 200 }}
            options={[
              {
                label: "静态上下文来源",
                value: "StaticContextSource",
              },
              {
                label: "动态上下文来源",
                value: "DynamicContextSource",
              },
            ]}
          ></Select>
        }
        extra={
          <>
            {currentContextSourceCategory === "DynamicContextSource" &&
              language === "java" && (
                <>
                  <Button onClick={showCurrentContextSourceTypeModal}>
                    上下文类型
                    <MyIcon iconName="nova-a-duobiaotou15x" />
                  </Button>
                  <Button onClick={showFilterConditionModal}>
                    筛选
                    <MyIcon iconName="nova-a-guangqi_guolv11x" />
                  </Button>
                </>
              )}
            {currentContextSourceCategory === "StaticContextSource" && (
              <Search
                onSearch={(value) => {
                  setFilterStaticContextSourceListKeyWord(value);
                  changeStaticContextSourceList(1, value);
                }}
                placeholder="请输入上下文名称"
                style={{ width: 200 }}
              />
            )}
            <Button>
              清空
              <MyIcon iconName="nova-remove" />
            </Button>
          </>
        }
      >
        <Layout style={{ minHeight: "60vh" }}>
          <Sider style={siderStyle} theme="light">
            {/*<span className={'text-gray-500 '}>已选中列表</span>*/}
            <div style={{ height: "70vh", overflow: "auto" }}>
              {currentContextSourceList &&
              currentContextSourceList.length > 0 ? (
                currentContextSourceList.map(
                  (contextSource: ContextSource, index: number) => {
                    return (
                      <Card
                        title={
                          <span className={"text-lg font-bold"}>
                            {index + 1}
                          </span>
                        } // 示例字段，请根据实际调整
                        size="small"
                        className="mb-2"
                        extra={
                          <>
                            <Button
                              variant="link"
                              size="small"
                              color="primary"
                              onClick={() =>
                                showCurrentContextSourceModal(contextSource)
                              }
                            >
                              详情
                            </Button>
                            <Button
                              variant="link"
                              size="small"
                              color="danger"
                              onClick={() =>
                                deleteSelectedCurrentContextSource(
                                  contextSource
                                )
                              }
                            >
                              删除
                            </Button>
                          </>
                        }
                      >
                        {/* 可添加更多展示内容 */}
                        <span className={"text-lg font-bold"}>
                          {contextSource?.sourceName}
                        </span>
                        <p className={"text-gray-500"}>
                          {getSourceTypeNameBySourceClass(
                            contextSource?.sourceClass
                          )}
                        </p>
                      </Card>
                    );
                  }
                )
              ) : (
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "100%",
                  }}
                >
                  <Empty description={"暂无选中上下文"} />
                </div>
              )}
            </div>
          </Sider>
          <Layout>
            <Content
              style={{ margin: "0 16px", overflow: "auto", height: "60vh" }}
            >
              <Row gutter={[16, 16]}>
                {
                  currentContextSourceCategory === "StaticContextSource"
                    ? staticContextSourceList
                      ? contextSourceListView(currentStaticContextSourceList)
                      : contextSourceListView([])
                    : currentDynamicContextSourceList
                    ? contextSourceListView(currentDynamicContextSourceList)
                    : contextSourceListView([])
                  /*currentOriginalContextSourceList?.map((originalContextSource: OriginalContextSource, index: number) => {
                                        return (

                                            <Col span={6}>


                                                <Card
                                                    title={
                                                        <Row>
                                                            <Col span={12}>
                                                                <span className={'text-lg font-bold'}>{originalContextSource?.objectName || originalContextSource?.dataName || originalContextSource?.processTemplateName || originalContextSource?.processName}</span>
                                                            </Col>
                                                            <Col span={12} className="text-right">
                                                                <Checkbox
                                                                    className={'ml-2'}
                                                                    checked={
                                                                        currentContextSourceList?.some((item: ContextSource) =>
                                                                            originalContextSource?.id != null && item?.sourceId === (originalContextSource?.id+"")
                                                                        )
                                                                    }
                                                                    onChange={(e) => {
                                                                        console.log("onChange", e.target.checked)
                                                                        processCurrentContextSourceList(e.target.checked, originalContextSource);
                                                                    }}
                                                                    onFocus={(e) => {

                                                                    }}
                                                                    value={originalContextSource?.id}></Checkbox>
                                                            </Col>
                                                        </Row>
                                                    } // 示例字段，请根据实际调整
                                                    size="small"
                                                    className="mb-2"
                                                >
                                                    {/!* 可添加更多展示内容 *!/}
                                                    <Button variant="link" size="small" color="primary">
                                                        <p>{originalContextSource?.description || originalContextSource?.objectName || originalContextSource?.currentNodeTip}</p>
                                                    </Button>
                                                </Card>

                                            </Col>

                                        );
                                    })*/
                }
              </Row>
            </Content>
            <Footer style={{ textAlign: "center" }}>
              <Pagination
                total={total}
                pageSize={defaultPageSize}
                showSizeChanger
                showQuickJumper
                showTotal={(total) => `Total ${total}`}
                onChange={(page, pageSize) => {
                  setCurrentPage(page);
                  changeDynamicContextSourceList(currentFilterConditionList);
                  changeStaticContextSourceList(
                    page,
                    filterStaticContextSourceListKeyWord
                  );
                }}
              />
            </Footer>
          </Layout>
        </Layout>
      </Card>

      <Modal
        title={
          <p className={"font-bold"}>{currentContextSource?.sourceName}</p>
        }
        closable={{ "aria-label": "Custom Close Button" }}
        open={isCurrentContextSourceModalOpen}
        onOk={handleCurrentContextSourceModalOk}
        onCancel={handleCurrentContextSourceModalCancel}
        okText={"确定"}
        cancelText={"取消"}
      >
        <Form
          layout="vertical"
          className={"overflow-auto max-h-[50vh]"}
          scrollToFirstError={{ block: "end", focus: true }}
          initialValues={currentContextSource}
          // onValuesChange={(v)=> { console.log(v)}}
        >
          <Form.Item
            label={<span className={"font-bold text-gray-600"}>脚本源ID</span>}
            name="sourceId"
          >
            <Input disabled={true} />
          </Form.Item>
          <Form.Item
            label={
              <span className={"font-bold text-gray-600"}>脚本源类名</span>
            }
            name="sourceClass"
          >
            <Input disabled={true} />
          </Form.Item>
          <Form.Item
            label={
              <span className={"font-bold text-gray-600"}>脚本源实例表名</span>
            }
            name="sourceInstanceTable"
          >
            <Input disabled={true} />
          </Form.Item>
          <Form.Item
            label={
              <span className={"font-bold text-gray-600"}>脚本源路径</span>
            }
            name="sourcePath"
          >
            <Input disabled={true} />
          </Form.Item>
          <Form.Item
            label={
              <span className={"font-bold text-gray-600"}>
                是否是通过模板来映射对实例
              </span>
            }
            name="isTemplateToInstance"
          >
            <Radio.Group
              options={commonRadioOptions}
              onChange={(value) => {}}
              optionType="button"
              buttonStyle="solid"
              size={"small"}
            />
          </Form.Item>
          {/*默认都为否，为true的时候多为发起实例数据时候使用，但这种情况多为后端处理*/}
          {/*<Form.Item
                        label={<span className={'font-bold text-gray-600'}>是否是通过模板来定义实例公式</span>}
                        name="isTemplateDefinitionInstanceFormula">
                        <Radio.Group
                            options={commonRadioOptions}
                            onChange={(value) => {

                            }}
                            optionType="button"
                            buttonStyle="solid"
                            size={'small'}
                        />
                    </Form.Item>*/}
          <Form.Item
            label={
              <span className={"font-bold text-gray-600"}>脚本源对象</span>
            }
            name="sourceObject"
          >
            <pre className={"bg-gray-100 p-2 rounded"}>
              {JSON.stringify(currentContextSource?.sourceObject, null, 4)}
            </pre>
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title={<p className={"font-bold"}>上下文类型配置</p>}
        closable={{ "aria-label": "Custom Close Button" }}
        open={isCurrentContextSourceTypeModalOpen}
        onOk={handleCurrentContextSourceTypeModalOk}
        onCancel={handleCurrentContextSourceTypeModalCancel}
        okText={"确定"}
        cancelText={"取消"}
      >
        <div className={"overflow-auto max-h-[50vh]"}>
          {/*                   <Checkbox.Group
                        defaultValue={currentContextSourceType}
                        onChange={(checkedValues) => {
                            console.log('checkedValues: ', checkedValues)
                            let uncheckedValues = checkedValues.filter((checkedValue) => !currentContextSourceType.includes(checkedValue));
                            setCurrentContextSourceType(['CustomObject']);
                        }}
                        style={{ width: '100%' }} >*/}
          <div>
            <Row>
              <Col span={24}>
                <Card
                  title={<span className={"text-gray-600"}>自定义对象</span>}
                  extra={
                    <Checkbox
                      className={"ml-2"}
                      checked={currentContextSourceType.includes(
                        "CustomObject"
                      )}
                      onClick={(e) => {
                        setCurrentContextSourceType("CustomObject");
                      }}
                      value="CustomObject"
                    ></Checkbox>
                  }
                >
                  <pre>
                    变量与函数将会跟着所选的自定义对象作为上下文发生变化
                  </pre>
                </Card>
              </Col>
              <Col span={24}>
                <Card
                  title={
                    <span className={"text-gray-600"}>自定义对象实例</span>
                  }
                  extra={
                    <>
                      <DebounceSelect
                        placeholder="请选择"
                        searchOptionsMethod={(commonPageInfoApiRequestDTO) => {
                          if (
                            !dependencyCallbackFunction?.getCustomObjectPageInfoByFilterConditions
                          )
                            return [];
                          return dependencyCallbackFunction
                            ?.getCustomObjectPageInfoByFilterConditions(
                              commonPageInfoApiRequestDTO
                            )
                            .then((res: any) => {
                              return res?.data?.list || [];
                            });
                        }}
                        searchInvolvedFields={[
                          `object_name`,
                          `creator->>'hrupName'`,
                        ]}
                        customOptionRender={(option) => {
                          return (
                            <div>
                              <span className={"font-bold"}>{option}</span>
                              <span className={"text-gray-500"}>
                                {option.creator?.hrupName}
                              </span>
                            </div>
                          );
                        }}
                        size={"small"}
                        style={{ width: "200px" }}
                      ></DebounceSelect>
                      <Checkbox
                        className={"ml-2"}
                        checked={currentContextSourceType.includes(
                          "CoBaseInstance"
                        )}
                        onClick={(e) => {
                          setCurrentContextSourceType("CoBaseInstance");
                        }}
                        value="CoBaseInstance"
                      ></Checkbox>
                    </>
                  }
                >
                  <pre>
                    变量与函数将会跟着所选的自定义对象实例作为上下文发生变化
                  </pre>
                </Card>
              </Col>
              <Col span={24}>
                <Card
                  title={<span className={"text-gray-600"}>审批流程模板</span>}
                  extra={
                    <Checkbox
                      className={"ml-2"}
                      checked={currentContextSourceType.includes(
                        "ApprovalProcessTemplate"
                      )}
                      onClick={(e) => {
                        setCurrentContextSourceType("ApprovalProcessTemplate");
                      }}
                      value="ApprovalProcessTemplate"
                    ></Checkbox>
                  }
                >
                  <pre>变量与函数将会跟着所选的审批流程作为上下文发生变化</pre>
                </Card>
              </Col>
              <Col span={24}>
                <Card
                  title={<span className={"text-gray-600"}>审批流程实例</span>}
                  extra={
                    <>
                      <Select
                        labelInValue
                        // showSearch={{ filterOption: false, onSearch: debounceFetcher }}
                        // notFoundContent={fetching ? <Spin size="small" /> : 'No results found'}

                        // options={options}
                        // optionRender={(option) => (
                        //     <div style={{ display: 'flex', alignItems: 'center' }}>
                        //         {option.data.avatar && <Avatar src={option.data.avatar} style={{ marginRight: 8 }} />}
                        //         {option.label}
                        //     </div>
                        // )}
                      />
                      <Checkbox
                        className={"ml-2"}
                        checked={currentContextSourceType.includes(
                          "ApprovalProcessInstance"
                        )}
                        onClick={(e) => {
                          setCurrentContextSourceType(
                            "ApprovalProcessInstance"
                          );
                        }}
                        value="ApprovalProcessInstance"
                      ></Checkbox>
                    </>
                  }
                >
                  <pre>
                    变量与函数将会跟着所选的审批流程实例作为上下文发生变化
                  </pre>
                </Card>
              </Col>
            </Row>
          </div>
        </div>
      </Modal>

      {/*过滤条件*/}
      <FilterConditionModal
        componentKey={"ContextSourceConfig"}
        visible={isFilterConditionModalOpen}
        onCancel={handleFilterConditionModalCancel}
        onConfirm={(filterConditionList: FilterCondition[]) => {
          setCurrentFilterConditionList(filterConditionList);
          changeDynamicContextSourceList(filterConditionList);
          handleFilterConditionModalConfirm();
        }}
      />
    </>
  );
};
