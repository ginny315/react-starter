window.APP_CONFIG = {
  company: "神威数智科技有限公司",
  copyright: "Copyright (c) 神威数智",
  favicon: "/favicon.ico",
  logo: "/favicon.ico",
  loginLogo: "/login-logo.jpg",
  title: "三月科技AI研发平台",
  fileApi: "/knowledgeBaseApi/v1/rag-system/show-file?file_id=",
  // localUrl: 'https://192.168.7.32:9222', //guoll
  localUrl: "https://192.168.3.34:9222", //ginny
  // localUrl: "http://localhost:9222", // 本地开发环境（HTTPS要求的secure context）
  logto: {
    // aliyun本地内网部署
    // endpoint: 'https://116.62.154.188:3001/',
    // appId: 'b2g4y01yjjjyo2tfpx8xo',
    // resources: ['https://api.thuwayRAG.local'],

    // 100部署
    endpoint: "https://192.167.253.100:33301/",
    appId: "8ch1imakbtq427ut3dvob",
    resources: ["https://api.sunera.local"],
  },
  molDatasetId: "sys-05dd56ae", // 全量mol文件数据集ID
};

window.BASIC_CONFIG = {
  useHMCheck: false,
  useCollection: true,
  useCountLimit: true,
  whiteList: [],
};
