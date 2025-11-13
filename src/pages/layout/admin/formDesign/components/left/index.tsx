import Draggable from "@/components/Draggable";
import MyIcon from "@/components/MyIcon";
import ModuleMap from "@/const/module";
import list from "@/plugins/form/source/list";
import HANDLE_TYPE from "@/utils/dist/action";
import { DragOverlay } from "@dnd-kit/core";
import { Card, Col, Collapse, List, Modal, Row, Tabs } from "antd";
import { createContext, useId, useMemo } from "react";
import "./index.less";
const { Meta } = Card;
const ReachableContext = createContext<string | null>(null);
const UnreachableContext = createContext<string | null>(null);

const Left = (props: any) => {
  const [modal, contextHolder] = Modal.useModal();
  const { historyManager, onSelectHistory, onRemoveHistory } = props;
  const activeHistory = useMemo(
    () => historyManager?.getCurrentIndex() - 1,
    [historyManager?.getCurrentIndex()]
  );
  const historyList = useMemo(
    () => historyManager?.getHistory().filter((item: any) => item?.type),
    [historyManager?.getHistory()]
  );
  const templateList = [
    {
      label: "发票模板",
      value: "invoice",
      icon: "nova-fapiao1",
      image: require("@/assets/mode/invoice.png"),
    },
  ];
  const items = [
    {
      key: "1",
      label: "基础组件",
      children: (
        <div className="h-full w-full overflow-hidden">
          <Row>
            {list.map((item: any, index: number) => (
              <Col span={12} key={index}>
                <Draggable id={useId()} data={item} transform={null}>
                  <div className="grab-box flex cursor-grab flex-col items-center p-1 gap-1 justify-center transition-all hover:shadow-md hover:text-[#165dff] min-h-16">
                    <MyIcon iconName={item.icon} size={20} color="#165dff" />
                    <h1 className="text-sm">{item.label}</h1>
                  </div>
                </Draggable>
              </Col>
            ))}
            <DragOverlay dropAnimation={null}>
              {props.dragComponent ? (
                <div className="flex flex-col items-center cursor-grabbing p-1 gap-1 justify-center transition-all border rounded-md hover:border-[#165dff] min-h-16">
                  <MyIcon
                    iconName={props.dragComponent.current?.icon ?? ""}
                    size={20}
                    color="#165dff"
                  />
                  <h1 className="text-sm">
                    {props.dragComponent.current?.label ?? ""}
                  </h1>
                </div>
              ) : null}
            </DragOverlay>
          </Row>
        </div>
      ),
    },
    {
      key: "2",
      label: "扩展组件",
      children: null,
    },
    {
      key: "3",
      label: "其他组件",
      children: null,
    },
  ];
  const handleTemplateClick = async (template: any) => {
    const confirmed = await modal.confirm({
      title: `确认使用${template.label}吗？`,
      content: "通过下方按钮确认使用",
    });
    if (confirmed) {
      props.onSelectTemplate(ModuleMap[template.value]);
    }
  };
  const children = [
    {
      key: "1",
      label: null,
      children: <Collapse items={items} defaultActiveKey={["1"]} />,
      icon: <MyIcon iconName="nova-zujian" size={14} />,
    },
    {
      key: "2",
      label: null,
      children: (
        <div>
          <div className="flex items-center justify-between">
            <span>字段列表</span>
          </div>
        </div>
      ),
      icon: <MyIcon iconName="nova-yewuziduanku" size={16} />,
    },
    {
      key: "3",
      label: null,
      children: (
        <div className="p-2">
          <List
            dataSource={historyList}
            renderItem={(item: any, index: number) => (
              <List.Item
                className={`cursor-pointer `}
                key={index}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectHistory(index + 1);
                }}
                actions={[
                  <a
                    key="list-loadmore-edit "
                    className="text-red-500"
                    onClick={(e) => {
                      e.stopPropagation();

                      onRemoveHistory(index + 1);
                    }}
                  >
                    删除
                  </a>,
                ]}
              >
                <div>
                  {activeHistory === index ? (
                    <MyIcon iconName="nova-gouxuan" size={16} color="#165dff" />
                  ) : (
                    <MyIcon iconName="nova-unchecked" size={16} />
                  )}
                </div>
                <div className="flex flex-col justify-between">
                  <span>{HANDLE_TYPE[item?.type]}组件</span>
                  <p className="text-xs text-gray-400">{item.time}</p>
                </div>
              </List.Item>
            )}
          />
        </div>
      ),
      icon: <MyIcon iconName="nova-lishijilu" size={16} />,
    },
    {
      key: "4",
      label: null,
      children: (
        <ReachableContext.Provider value="Light">
          <div className="h-full w-full p-2 overflow-hidden">
            <Row>
              {templateList.map((item: any, index: number) => (
                <Col span={24} key={index}>
                  <Card
                    hoverable
                    cover={
                      <img
                        draggable={false}
                        alt={item.label}
                        src={item.image}
                      />
                    }
                    onClick={() => handleTemplateClick(item)}
                  >
                    <Meta title={item.label} className="text-center" />
                  </Card>
                </Col>
              ))}
            </Row>
          </div>
          {contextHolder}
          <UnreachableContext.Provider value="Bamboo" />
        </ReachableContext.Provider>
      ),
      icon: <MyIcon iconName="nova-yingpingmoban" size={18} />,
    },
  ];

  return (
    <div className="h-full">
      <Tabs
        tabPosition="left"
        defaultActiveKey="1"
        items={children}
        className="overflow-hidden h-full left-tab-box"
      />
    </div>
  );
};
export default Left;
