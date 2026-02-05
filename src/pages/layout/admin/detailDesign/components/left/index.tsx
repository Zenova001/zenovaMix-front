import MyIcon from "@/components/MyIcon";
import {
  detailBasicComponents,
  detailExtendedComponents,
  allDetailComponents,
} from "@/plugins/detail/source/list";
import createDetailObj from "@/plugins/detail/utils/createObj";
import { useModel } from "@umijs/max";
import { Col, Collapse, Row } from "antd";
import { useEffect, useRef } from "react";
import sortablejs from "sortablejs";
import "./index.less";

const Left = () => {
  const basicSortableRef = useRef<HTMLDivElement>(null);
  const extendedSortableRef = useRef<HTMLDivElement>(null);
  const { addListComponent } = useModel("list");

  // 初始化基础组件拖拽
  useEffect(() => {
    const container = basicSortableRef.current;
    if (!container) return;

    const sortableInstance = new sortablejs(container, {
      group: {
        name: "shared",
        put: false,
        pull: "clone",
      },
      sort: false,
      animation: 150,
      onEnd: (evt) => {
        const draggedSourceItem = detailBasicComponents[evt.oldIndex!];
        const obj = createDetailObj(draggedSourceItem.value);
        addListComponent(obj);
      },
      onClone: (evt) => {
        console.log(evt);
      },
    });

    return () => {
      sortableInstance.destroy();
    };
  }, [addListComponent]);

  // 初始化扩展组件拖拽
  useEffect(() => {
    const container = extendedSortableRef.current;
    if (!container) return;

    const sortableInstance = new sortablejs(container, {
      group: {
        name: "shared",
        put: false,
        pull: "clone",
      },
      sort: false,
      animation: 150,
      onEnd: (evt) => {
        const draggedSourceItem = detailExtendedComponents[evt.oldIndex!];
        const obj = createDetailObj(draggedSourceItem.value);
        addListComponent(obj);
      },
      onClone: (evt) => {
        console.log(evt);
      },
    });

    return () => {
      sortableInstance.destroy();
    };
  }, [addListComponent]);

  // 渲染组件列表
  const renderComponentList = (
    components: any[],
    ref: React.RefObject<HTMLDivElement>
  ) => (
    <div className="h-full w-full overflow-hidden">
      <Row ref={ref}>
        {components?.map((item: any) => (
          <Col
            span={12}
            key={item?.value}
            className="p-1"
            data-value={item?.value}
          >
            <div className="outline outline-offset-3 outline-gray-300 outline-1 grab-box flex cursor-grab flex-col items-center p-1 gap-1 justify-center transition-all hover:shadow-md hover:text-[#165dff] min-h-16">
              <MyIcon iconName={item?.icon} size={20} color="#165dff" />
              <h1 className="text-sm">{item?.label}</h1>
            </div>
          </Col>
        ))}
      </Row>
    </div>
  );

  const collapseItems = [
    {
      key: "basic",
      label: "基础组件",
      children: renderComponentList(detailBasicComponents, basicSortableRef),
    },
    {
      key: "extended",
      label: "扩展组件",
      children: renderComponentList(detailExtendedComponents, extendedSortableRef),
    },
  ];

  return (
    <div className="left-tab-box">
      <Collapse
        items={collapseItems}
        defaultActiveKey={["basic", "extended"]}
        ghost
        bordered={false}
      />
    </div>
  );
};

export default Left;
