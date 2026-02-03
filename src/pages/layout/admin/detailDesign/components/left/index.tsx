import MyIcon from "@/components/MyIcon";
import { detailBasicComponents } from "@/plugins/detail/source/list";
import createListObj from "@/plugins/list/utils/createObj";
import { useModel } from "@umijs/max";
import { Col, Row } from "antd";
import { useEffect, useRef } from "react";
import sortablejs from "sortablejs";
import "./index.less";
const Left = () => {
  const sortableContainerRef = useRef<HTMLDivElement>(null);
  const { addListComponent } = useModel("list");
  useEffect(() => {
    const container = sortableContainerRef.current;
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
        const obj = createListObj(draggedSourceItem.value);
        addListComponent(obj);
      },
      // clone一个元素的时候触发
      onClone: (/**Event*/ evt) => {
        console.log(evt);
      },
    });
    // 6. 组件卸载时销毁 Sortable 实例，防止内存泄漏
    return () => {
      sortableInstance.destroy();
    };
  }, []);
  const items = [
    {
      key: "1",
      label: "基础组件",
      children: (
        <div>
          <div className="h-full w-full overflow-hidden">
            <Row>
              {detailBasicComponents?.map((item: any, index: number) => (
                // 用 item 唯一标识作为 key（优先 item.key，无则用 label+icon 组合，避免 index）
                <Col span={12} key={item?.value} className="p-1">
                  <div className="outline outline-offset-3 outline-gray-300 outline-1 grab-box flex cursor-grab flex-col items-center p-1 gap-1 justify-center transition-all hover:shadow-md hover:text-[#165dff] min-h-16">
                    <MyIcon iconName={item?.icon} size={20} color="#165dff" />
                    <h1 className="text-sm">{item?.label}</h1>
                  </div>
                </Col>
              ))}
            </Row>
          </div>
        </div>
      ),
    },
    {
      key: "2",
      label: "容器组件",
      children: <div>容器组件</div>,
    },
  ];
  return (
    <div className="left-tab-box">
      {/* <Collapse items={items} ghost  /> */}
      <div>
        <div className="h-full w-full overflow-hidden">
          <Row ref={sortableContainerRef}>
            {detailBasicComponents?.map((item: any, index: number) => (
              // 用 item 唯一标识作为 key（优先 item.key，无则用 label+icon 组合，避免 index）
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
      </div>
    </div>
  );
};
export default Left;
