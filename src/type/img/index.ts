// 定义应用模块类型
interface ApplicationModule {
  id?: string;
  applicationName: string;
  applicationType: "system" | "custom";
  moduleName: string;
  icon?: string;
}

// 定义上传返回结果类型
interface ImgUploadRes {
  code: number;
  message: string;
  data: {
    simpleImageInfoId: number;
    imageUrl: string;
  };
  timestamp: number;
  pageInfo: {
    total: number;
    pageNum: number;
    pageSize: number;
    totalPages: number;
  };
}

// 

export { ApplicationModule, ImgUploadRes };
