import { HierarchyApi } from "@/api/methods/hierarchy";
import MyIcon from "@/components/MyIcon";
import { groupBySurnameFirstLetter } from "@/utils/sort";
import {
  Avatar as AvatarMobile,
  IndexBar as IndexBarMobile,
  List as ListMobile,
  Popup as PopupMobile,
  SearchBar as SearchBarMobile,
} from "antd-mobile";
import { useEffect, useState } from "react";

const AddressBook = (props: any) => {
  const [visible, setVisible] = useState(false);
  const [selected, setSelected]: any = useState(props.value || []);
  const [addressList, setAddressList]: any = useState([]);
  // 搜索框文本
  const [searchText, setSearchText] = useState("");
  // 根据id获取所有用户信息
  const getAllUserInfoById = async () => {
    const res: any =
      await HierarchyApi.getAllHRUPInfoOfMainUserListByTenantId();
    setAddressList(groupBySurnameFirstLetter(res.data || [], "hrupName"));
  };
  // 检查是否已选中
  const isSelected = (hrupId: string) => {
    return selected.some((p: any) => p.hrupId === hrupId);
  };

  // 切换选择状态
  const toggleSelect = (person: any) => {
    setSelected((prev: any) => {
      const exists = prev.some((p: any) => p.hrupId === person.hrupId);
      return exists
        ? prev.filter((p: any) => p.hrupId !== person.hrupId)
        : [...prev, person];
    });
  };
  useEffect(() => {
    getAllUserInfoById();
  }, []);
  // 人员列表项
  const ListItem = ({ person }: any) => {
    return (
      <ListMobile.Item
        key={person.hrupId}
        onClick={() => toggleSelect(person)}
        prefix={<AvatarMobile src={person?.hrupImg || ""} />}
        arrowIcon={false}
        extra={
          isSelected(person.hrupId) ? (
            <MyIcon iconName="nova-gouxuan" color="#1296db" />
          ) : null
        }
      >
        {person?.hrupName ?? "未知命名"}
      </ListMobile.Item>
    );
  };
  return (
    <div onClick={() => !props.disabled && setVisible(true)}>
      <p>
        {selected.length ? (
          selected?.map((p: any) => p.hrupName).join("、")
        ) : (
          <span className="text-[#ccc]">
            {props.placeholder || "请选择组织架构..."}
          </span>
        )}
      </p>
      <PopupMobile
        visible={visible}
        closeOnMaskClick
        onClose={() => {
          setVisible(false);
          props.onChange(selected);
        }}
        bodyStyle={{ height: "60vh" }}
        position="bottom"
      >
        <div className="bg-white p-2">
          <SearchBarMobile
            placeholder="请输入内容"
            value={searchText}
            onChange={setSearchText}
          />
        </div>
        <IndexBarMobile>
          {addressList.map((item: any) => {
            return (
              <IndexBarMobile.Panel
                index={item.group}
                title={`${item.group}`}
                key={item.group}
              >
                <ListMobile>
                  {item.items.map((item: any) => {
                    return <ListItem person={item} key={item.hrupId} />;
                  })}
                </ListMobile>
              </IndexBarMobile.Panel>
            );
          })}
        </IndexBarMobile>
      </PopupMobile>
    </div>
  );
};
export default AddressBook;
