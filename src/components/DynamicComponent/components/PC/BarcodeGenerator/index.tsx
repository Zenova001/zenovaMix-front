import JsBarcode from "jsbarcode";
import { useEffect, useRef, useState } from "react";

const BarcodeGenerator = (props: any) => {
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
    JsBarcode(canvasRef.current, props.value || "123456789012", { ...props });
  };
  // 初始生成
  useEffect(() => {
    generateBarcode();
  }, [props]);
  return (
    <div className="barcode-generator w-full">
      {/* 用于显示的canvas */}
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
};

export default BarcodeGenerator;
