import MyIcon from "@/components/MyIcon";
import "./index.scss";

export default function SelectResult(props: any) {
  let { list, del } = props;
  const getNodeByType = ({ type, data, cancel }: any) => {
    if (type === "role") {
      return data.map((item: any) => (
        <li key={item.roleId}>
          <MyIcon iconName="nova-role" />
          <span>{item.roleName}</span>
          <MyIcon iconName="nova-fanhui" onClick={() => cancel(item)} />
        </li>
      ));
    } else if (type === "department") {
      return data.map((item: any) => (
        <li key={item.id}>
          <MyIcon iconName="nova-file" />
          <span>{item.departmentName}</span>
          <MyIcon iconName="nova-fanhui" onClick={() => cancel(item)} />
        </li>
      ));
    } else if (type === "employee") {
      return data.map((item: any) => (
        <li key={item.id}>
          <MyIcon iconName="nova-people" />
          <span>{item.employeeName}</span>
          <MyIcon iconName="nova-fanhui" onClick={() => cancel(item)} />
        </li>
      ));
    }
  };
  let total = list.reduce((a: number, b: any) => a + b.data.length, 0);
  return (
    <div className="select-result l">
      <p className="clear">
        已选（{total}）<a onClick={del}>清空</a>
      </p>
      <ul>{list.map((item: any) => getNodeByType(item))}</ul>
    </div>
  );
}
