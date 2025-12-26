import { fileAlovaInstance, imgAlovaInstance } from "../index";

const fileApi = {
  // 上传简单图片
  uploadSimpleImage: (params: any) => {
    return fileAlovaInstance.Post(
      "/api/restful/file/simpleImageInfo/uploadSimpleImage",
      params
    );
  },
  // 获取文件url
  getFileUrl: (url: any, params?: any) => {
    return imgAlovaInstance.Get(url, {
      responseType: "blob",
      transform: async (response: unknown) => {
        if (response instanceof Blob) {
          return URL.createObjectURL(response);
        } else if (response instanceof Response) {
          const blob = await response.blob();
          return URL.createObjectURL(blob);
        } else if (
          response &&
          typeof response === "object" &&
          "data" in response
        ) {
          // 检查是否是 Alova 响应对象，包含 data 属性
          const responseData = (response as any).data;
          if (responseData instanceof Blob) {
            return URL.createObjectURL(responseData);
          }
        } else if (
          response &&
          typeof response === "object" &&
          "blob" in response
        ) {
          // 如果是 axios 风格的响应对象
          const responseBlob = await (response as any).blob();
          return URL.createObjectURL(responseBlob);
        }
        throw new Error("Response is not a Blob or Response object");
      },
    });
  },
};

export default fileApi;
