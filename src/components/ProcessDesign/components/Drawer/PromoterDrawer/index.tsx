import AddressBook from "@/components/DynamicComponent/components/PC/AddressBook";
import { arrToStr } from "@/utils/process";
import { Button, Drawer } from "antd";
import { useEffect, useState } from "react";
import "./index.less";

export default function PromoterDrawer(props: any) {
  const { promoterDrawer, flowPermission1, setPromoter, setFlowPermission } =
    props.store;

  let [promoterVisible, setPromoterVisible] = useState(false);
  let [config, setConfig] = useState<any>([]);
  let [checkedList, setCheckedList] = useState<any>([]);
  useEffect(() => {
    setConfig(flowPermission1?.value);
  }, [flowPermission1]);

  const addPromoter = () => {
    setCheckedList(config);
    setPromoterVisible(true);
  };
  const surePromoter = (data: any) => {
    setConfig(data);
    setPromoterVisible(false);
  };
  const savePromoter = () => {
    setFlowPermission({
      value: config,
      flag: true,
      id: flowPermission1.id,
    });
    closeDrawer();
  };
  const closeDrawer = () => {
    setPromoter(false);
  };
  return (
    <Drawer
      title="发起人"
      open={promoterDrawer}
      className="set_promoter"
      closable={false}
      width={550}
      footer={
        <div className="flex justify-end gap-2 items-center">
          <Button type="primary" onClick={savePromoter}>
            确 定
          </Button>
          <Button onClick={closeDrawer}>取 消</Button>
        </div>
      }
      onClose={savePromoter}
    >
      <div className="demo-drawer-content">
        <div className="promoter_content drawer_content">
          <p>{arrToStr(config) || "选择发起人："}</p>
          {/* <Button type="primary" onClick={addPromoter}>
            添加/修改发起人
          </Button> */}
          <AddressBook
            visible={promoterVisible}
            setVisible={setPromoterVisible}
          />
        </div>

        {/* <SelectDialog
          type="employees"
          isDepartment={true}
          visible={promoterVisible}
          setVisible={setPromoterVisible}
          data={checkedList}
          changeEvent={surePromoter}
        /> */}
      </div>
    </Drawer>
  );
}
