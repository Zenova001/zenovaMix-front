interface ApplicationModule {
  id?: string;
  applicationName: string;
  applicationType: "system" | "custom";
  moduleName: string;
  icon?: string;
}
interface ApplicationModuleRes {
  code: number | string;
  message: string;
  data: {
    innerMap: {};
    empty: true;
  };
}
export { ApplicationModule, ApplicationModuleRes };
