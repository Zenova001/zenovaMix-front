import { fileAlovaInstance } from "../index";

const fileApi = {
  // 上传简单图片
  uploadSimpleImage: (params: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/file/simpleImageInfo/uploadSimpleImage",
      params,
      {
        headers: {
          mimeType: "multipart/form-data",
        },
      }
    );
  },
};

export default fileApi;
