import MyIcon from "@/components/MyIcon";
import { Modal as MobileModal } from "antd-mobile";
import JsBarcode from "jsbarcode";
import { useRef, useState } from "react";
const MobileQRCode = (props: any) => {
  const [barcodeOptions, setBarcodeOptions] = useState({
    format: "CODE128",
    width: props.componentSetting?.width || 2,
    height: 100,
    displayValue: true,
    fontSize: 16,
  });
  // 条形码容器引用
  const canvasRef: any = useRef(null);
  // 生成条形码
  const generateBarcode = () => {
    JsBarcode(canvasRef.current, props.value || "123456789012", {
      ...barcodeOptions,
    });
  };

  // 点击二维码显示弹窗
  const handleClick = () => {
    MobileModal.show({
      title: "条形码",
      content: (
        <div className="w-full h-full flex items-center justify-center">
          <canvas ref={canvasRef} className="w-full h-full" />
        </div>
      ),
      closeOnMaskClick: true,
      afterShow: () => generateBarcode(),
    });
  };
  return (
    <div>
      <div className="w-full h-full flex items-center " onClick={handleClick}>
        <MyIcon iconName="nova-tiaoxingma" size={20} />
      </div>
    </div>
  );
};

export default MobileQRCode;
