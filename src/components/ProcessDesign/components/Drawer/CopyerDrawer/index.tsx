import AddressBook from "@/components/DynamicComponent/components/PC/AddressBook";
import MyIcon from "@/components/MyIcon";
import { copyerStr, removeEle } from "@/utils/process";
import { Button, Checkbox, Drawer } from "antd";
import { useEffect, useState } from "react";
import SelectDialog from "../../Dialog/SelectDialog";
import "./index.less";

export default function CopyerDrawer(props: any) {
  let { copyerDrawer, copyerConfig1, setCopyerConfig, setCopyer } = props.store;
  let [copyerVisible, setCopyerVisible] = useState(false);
  let [config, setConfig] = useState({ nodeUserList: [] });
  let [ccSelfSelectFlag, setCcSelfSelectFlag] = useState<any>([]);
  let [checkedList, setCheckedList] = useState<any>([]);
  useEffect(() => {
    if (!copyerConfig1?.value) return;
    setConfig(copyerConfig1?.value);
    setCcSelfSelectFlag(
      copyerConfig1?.value.ccSelfSelectFlag == 0
        ? []
        : [copyerConfig1?.value.ccSelfSelectFlag]
    );
  }, [copyerConfig1]);

  const addCopyer = () => {
    setCopyerVisible(true);
    setCheckedList(config.nodeUserList);
  };
  const sureCopyer = (data: any) => {
    setCopyerVisible(false);
    setConfig({ ...config, nodeUserList: data });
  };
  const saveCopyer = () => {
    let data = {
      ...config,
      ccSelfSelectFlag: ccSelfSelectFlag.length == 0 ? 0 : 1,
      error: copyerStr(config),
    };
    setCopyerConfig({
      value: data,
      flag: true,
      id: copyerConfig1?.id,
    });
    closeDrawer();
  };
  const closeDrawer = () => {
    setCopyer(false);
  };
  return (
    <Drawer
      title="抄送人设置"
      open={copyerDrawer}
      className="set_copyer"
      closable={false}
      width={550}
      footer={
        <div className="flex item-center justify-end gap-2">
          <Button type="primary" onClick={saveCopyer}>
            确 定
          </Button>
          <Button onClick={closeDrawer}>取 消</Button>
        </div>
      }
      onClose={saveCopyer}
    >
      <div className="demo-drawer-content">
        <div className="copyer_content drawer_content">
          {/* <Button type="primary" onClick={addCopyer}>
            添加成员
          </Button> */}
          <AddressBook visible={copyerVisible} setVisible={setCopyerVisible} />
          <p className="selected_list">
            {config.nodeUserList.map((item: any, index: number) => (
              <span key={index}>
                {item.name}
                <MyIcon
                  iconName="nova-guanbi"
                  onClick={() =>
                    removeEle(config.nodeUserList, item, "targetId")
                  }
                />
              </span>
            ))}
            {config.nodeUserList.length != 0 ? (
              <a onClick={() => (config.nodeUserList = [])}>清除</a>
            ) : (
              ""
            )}
          </p>
          <Checkbox.Group
            value={ccSelfSelectFlag}
            onChange={setCcSelfSelectFlag}
            className="clear"
          >
            <Checkbox value={1}>允许发起人自选抄送人</Checkbox>
          </Checkbox.Group>
        </div>

        <SelectDialog
          type="employeesRole"
          visible={copyerVisible}
          setVisible={setCopyerVisible}
          data={checkedList}
          changeEvent={sureCopyer}
        />
      </div>
    </Drawer>
  );
}
