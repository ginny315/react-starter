// 全局类型声明
// 参考 sunera 项目的配置结构

declare global {
  interface Window {
    APP_CONFIG: {
      company: string;
      copyright: string;
      favicon: string;
      logo: string;
      loginLogo: string;
      title: string;
      fileApi: string;
      localUrl: string;
      logto: {
        endpoint: string;
        appId: string;
        resources: string[];
      };
      molDatasetId: string;
    };
    BASIC_CONFIG: {
      useHMCheck: boolean;
      useCollection: boolean;
      useCountLimit: boolean;
      whiteList: string[];
    };
  }
}

export {};
