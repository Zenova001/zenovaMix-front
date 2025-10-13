import { Mask } from "antd-mobile";

// 自定义内容
const Loading = ({ Loading }: { Loading: boolean }) => {
  return (
    <>
      <Mask visible={Loading} color="white">
        <div>内容</div>
      </Mask>
    </>
  );
};
export default Loading;
