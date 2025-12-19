import contentEmpty from "@/assets/img/empty/content-empty.svg";
import linkEmpty from "@/assets/img/empty/link-empty.svg";
import messageEmpty from "@/assets/img/empty/message-empty.svg";
import networkEmpty from "@/assets/img/empty/network-empty.svg";
import { Empty } from "antd";

const CustomEmpty = (props: any) => {
  const { description, image, size } = props;
  const ImgMap: Record<string, string> = {
    messageEmpty,
    contentEmpty,
    linkEmpty,
    networkEmpty,
  };
  return (
    <div className="w-full flex justify-center items-center h-full">
      <Empty
        description={description}
        image={
          ImgMap[image] ||
          "https://gw.alipayobjects.com/zos/antfincdn/ZHrcdLPrvN/empty.svg"
        }
        styles={{ image: { height: size || 100 } }}
      />
    </div>
  );
};
export default CustomEmpty;
