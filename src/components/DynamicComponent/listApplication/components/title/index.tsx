import { useModel } from "@umijs/max";
import { Image } from "antd";

const Title = ({ component }: any) => {
  const { selectedObject } = useModel("application");

  return (
    <div className="bg-white rounded-xl shadow-sm transition-shadow duration-300 p-6 border border-gray-100">
      {/* <!-- 图标 + 标题 同行区域（核心：flex 布局） --> */}
      <div className="flex items-center mb-1">
        {/* <!-- 图标 --> */}
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center mr-3">
          <Image
            src={component?.componentSetting?.icon || ""}
            alt=""
            preview={false}
          />
        </div>
        {/* <!-- 标题 --> */}
        <h3 className="text-xl font-semibold text-gray-800">
          {component?.componentSetting?.title ||
            selectedObject?.objectName ||
            ""}
        </h3>
      </div>
      {/* <!-- 描述区域（单独下一行） --> */}
      <p className="text-gray-500 text-sm leading-relaxed">
        {component?.componentSetting?.description ||
          selectedObject?.objectComment ||
          ""}
      </p>
    </div>
  );
};
export default Title;
