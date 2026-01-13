import { PlusOutlined } from "@ant-design/icons";

import { Form, Image, message, Upload } from "antd";
import { useState } from "react";

const ImgUpload = ({ component }: any) => {
  const [fileList, setFileList] = useState<any>([]);
  const [previewImage, setPreviewImage] = useState<string>("");
  const [previewOpen, setPreviewOpen] = useState<boolean>(false);
  const handlePreview = (file: any) => {
    setPreviewImage(file.url || file.thumbUrl);
    setPreviewOpen(true);
  };
  return (
    <Form.Item name="icon" label="图标">
      {/* 图标列表 */}
      <Upload
        listType="picture-card"
        maxCount={1}
        name="icon"
        beforeUpload={(file: any) => {
          const isImage = file.type.startsWith("image/");
          if (!isImage) {
            message.error("请上传图片文件");
          }
          return isImage;
        }}
        onChange={(info: any) => {
          setFileList(info.fileList);
        }}
        onPreview={handlePreview}
      >
        <PlusOutlined />
      </Upload>
      {previewImage && (
        <Image
          wrapperStyle={{ display: "none" }}
          preview={{
            visible: previewOpen,
            onVisibleChange: (visible: boolean) => setPreviewOpen(visible),
            afterOpenChange: (visible: boolean) =>
              !visible && setPreviewImage(""),
          }}
          src={previewImage}
        />
      )}
    </Form.Item>
  );
};
export default ImgUpload;
