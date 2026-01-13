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
      "https://at.alicdn.com/t/c/font_5018337_6v5vzeby65i.js?spm=a313x.manage_type_myprojects.i1.11.43e73a81u5np5b&file=font_5018337_6v5vzeby65i.js",
  });
  return <IconFont {...restProps} type={iconName} />;
};
export default MyIcon;
