import MyIcon from "@/components/MyIcon";
import { Modal as MobileModal } from "antd-mobile";
import QRCode from "qrcode";
import { useEffect, useRef, useState } from "react";
const MobileQRCode = (props: any) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const generateQRCode = async () => {
    try {
      // 生成二维码
      await QRCode.toCanvas(canvasRef.current, props.componentSetting.value, {
        width: 16,
        color: {
          dark: "#000000",
          light: "#ffffff",
        },
        margin: 4,
      });
    } catch (err) {
      setError("二维码生成失败");
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    // 重置状态
    setIsLoading(true);
    setError(null);
    generateQRCode();
  }, [props.componentSetting]);

  if (error) {
    return <div style={{ ...props.style, color: "red" }}>{error}</div>;
  }
  // 点击二维码显示弹窗
  const handleClick = () => {
    MobileModal.show({
      title: "二维码",
      content: (
        <div className="w-full h-full flex items-center justify-center">
          <canvas ref={canvasRef} className="w-full h-full" />
        </div>
      ),
      closeOnMaskClick: true,
      afterShow: () => generateQRCode(),
    });
  };
  return (
    <div>
      <div className="w-full h-full flex items-center " onClick={handleClick}>
        <MyIcon iconName="nova-erweima" size={20} />
      </div>
    </div>
  );
};

export default MobileQRCode;
