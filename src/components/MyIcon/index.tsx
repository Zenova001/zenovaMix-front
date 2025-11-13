import { createFromIconfontCN } from "@ant-design/icons";
interface Icon {
  iconName: string;
  color?: string;
  size?: string | number;
  [key: string]: any; // 允许其他额外属性
}
const MyIcon = ({ iconName, color, size, ...restProps }: Icon) => {
  const IconFont = createFromIconfontCN({
    extraCommonProps: {
      style: {
        fontSize: size + "px",
        color: color,
      },
    },
    scriptUrl:
      "https://at.alicdn.com/t/c/font_5018337_quupp30a7i.js?spm=a313x.manage_type_myprojects.i1.10.40373a81nt8FGU&file=font_5018337_quupp30a7i.js",
  });
  return <IconFont {...restProps} type={iconName} />;
};
export default MyIcon;
