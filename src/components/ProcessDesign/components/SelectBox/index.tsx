import MyIcon from "@/components/MyIcon";
import "./index.scss";

export default function SelectBox(props: any) {
  let { list } = props;
  let getNodeByType = (elem: any) => {
    if (elem.type === "role") {
      return elem.data.map((item: any) => (
        <li
          key={item.roleId}
          className={`check_box ${
            elem.isActive && elem.isActive(item) ? "active" : ""
          } ${elem.not ? "not" : ""}`}
          onClick={() => elem.change(item)}
        >
          <a
            title={item.description}
            className={
              elem.isActiveItem && elem.isActiveItem(item) ? "active" : ""
            }
          >
            <MyIcon iconName="nova-role" />
            {item.roleName}
          </a>
        </li>
      ));
    } else if (elem.type === "department") {
      return elem.data.map((item: any) => (
        <li
          key={item.id}
          className={`check_box ${!elem.isDepartment ? "not" : ""}`}
        >
          {elem.isDepartment ? (
            <a
              className={elem.isActive(item) ? "active" : ""}
              onClick={() => elem.change(item)}
            >
              <MyIcon iconName="nova-file" />
              {item.departmentName}
            </a>
          ) : (
            <a>
              <MyIcon iconName="nova-file" />
              {item.departmentName}
            </a>
          )}
          <i onClick={() => elem.next(item)}>下级</i>
        </li>
      ));
    } else if (elem.type === "employee") {
      return elem.data.map((item: any) => (
        <li key={item.id} className="check_box">
          <a
            className={elem.isActive(item) ? "active" : ""}
            onClick={() => {
              elem.change(item);
            }}
            title={item.departmentNames}
          >
            <MyIcon iconName="nova-people" />
            {item.employeeName}
          </a>
        </li>
      ));
    }
  };
  return (
    <ul className="select-box">
      {list.map((elem: any) => getNodeByType(elem))}
    </ul>
  );
}
