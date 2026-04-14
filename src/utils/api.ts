let api_host = `/v1`;
let logto_host = `/logto`;
let api_vc = `/api_vc`;
export { api_host, logto_host, api_vc };

// API 端点配置
// 使用示例：
// import api from '@/utils/api';
// import { useFetchUserInfo } from '@/hooks/user-setting-hooks';
//
// const { data: userInfo } = useFetchUserInfo();
// const settingUrl = api.setting(userInfo.sub); // 从 userInfo.sub 获取 userId

export default {
  // user
  createRagflowAccount: `${api_host}/user/auth_with_token`,
  login: `${api_host}/user/login`,
  logout: `${api_host}/user/logout`,
  register: `${api_host}/user/register`,
  setting_original: `${api_host}/user/setting`,
  setting: (userId: string) => `${logto_host}/api/users/${userId}`,
  user_info: `${api_host}/user/info`,
  tenant_info: `${api_host}/user/tenant_info`,
  set_tenant_info: `${api_host}/user/set_tenant_info`,
  updatePwd: (userId: string) => `${logto_host}/v1/users/${userId}/password`,
  updateAvatar: (userId: string) => `${logto_host}/v1/users/${userId}/avatar`,
  getAvatar: `${logto_host}/v1/users/avatar/base64`,
  operationLog: `${logto_host}/v1/operation-log`,
  profileSetting: `${logto_host}/v1/users/profile`,

  // team
  addTenantUser: (tenantId: string) => `${api_host}/tenant/${tenantId}/user`,
  listTenantUser: (tenantId: string) =>
    `${api_host}/tenant/${tenantId}/user/list`,
  deleteTenantUser: (tenantId: string, userId: string) =>
    `${api_host}/tenant/${tenantId}/user/${userId}`,
  listTenant: `${api_host}/tenant/list`,
  agreeTenant: (tenantId: string) => `${api_host}/tenant/agree/${tenantId}`,

  // llm model
  factories_list: `${api_host}/llm/factories`,
  llm_list: `${api_host}/llm/list`,
  my_llm: `${api_host}/llm/my_llms`,
  set_api_key: `${api_host}/llm/set_api_key`,
  add_llm: `${api_host}/llm/add_llm`,
  delete_llm: `${api_host}/llm/delete_llm`,
  deleteFactory: `${api_host}/llm/delete_factory`,

  // organization management
  getOrgDepInfo: (orgId: string) =>
    `${logto_host}/api/organizations/${orgId}`,
  deleteTenantOrganization: (tenantId: string, orgId: string) =>
    `${api_host}/tenant/${tenantId}/organization/${orgId}`,
  updateTenantOrganizationRole: (tenantId: string, orgId: string) =>
    `${api_host}/tenant/${tenantId}/organization/${orgId}/role`,
  removeOrganizationUser: (orgId: string, userId: string) =>
    `${logto_host}/api/organizations/${orgId}/users/${userId}`,
  inviteOrganizationUser: (orgId: string) =>
    `${logto_host}/api/organizations/${orgId}/users/invitations`,
  getOrganizationInvitation: (orgId: string, invitationId: string) =>
    `${logto_host}/api/organizations/${orgId}/users/invitations/${invitationId}`,
  cancelOrganizationInvitation: (orgId: string, invitationId: string) =>
    `${logto_host}/api/organizations/${orgId}/users/invitations/${invitationId}`,
  listOrganizationUsers: (orgId: string) =>
    `${logto_host}/api/organizations/${orgId}/users`,
  updateOrganizationUserRole: (orgId: string, userId: string) =>
    `${logto_host}/api/organizations/${orgId}/users/${userId}/role`,
  getOrganizationUserInfo: (userId: string) =>
    `${logto_host}/api/users/${userId}`,
  createOrganizationUser: () => `${logto_host}/api/users`,
  organizationUserInfo: `${logto_host}/api/organizations/user-info`,
  getOrganizationRoleInfo: (orgId: string) =>
    `${logto_host}/api/organizations/${orgId}/roles`,

  // log
  listLogs: `${api_host}/log/list`,
  createLog: `${api_host}/log/create`,
  deleteLog: `${api_host}/log/delete`,
  updateLog: `${api_host}/log/update`,

  // knowledge base
  createKnowledgeBase: `${api_host}/knowledge/create`,
  listKnowledgeBase: `${api_host}/knowledge/list`,
  deleteKnowledgeBase: (kbId: string) => `${api_host}/knowledge/${kbId}`,
  updateKnowledgeBase: (kbId: string) => `${api_host}/knowledge/${kbId}`,

  // data management
  uploadFile: `${api_host}/data/upload`,
  listFiles: `${api_host}/data/list`,
  deleteFile: (fileId: string) => `${api_host}/data/${fileId}`,
  downloadFile: (fileId: string) => `${api_host}/data/${fileId}/download`,

  // task management
  createTask: `${api_host}/task/create`,
  listTasks: `${api_host}/task/list`,
  deleteTask: (taskId: string) => `${api_host}/task/${taskId}`,
  updateTask: (taskId: string) => `${api_host}/task/${taskId}`,
  getTaskDetail: (taskId: string) => `${api_host}/task/${taskId}/detail`,

  // prediction
  molecularPrediction: `${api_host}/prediction/molecular`,
  devicePrediction: `${api_host}/prediction/device`,
  getPredictionResult: (predictionId: string) =>
    `${api_host}/prediction/${predictionId}/result`,

  // virtual screening
  createScreening: `${api_host}/screening/create`,
  listScreenings: `${api_host}/screening/list`,
  getScreeningResult: (screeningId: string) =>
    `${api_host}/screening/${screeningId}/result`,
  deleteScreening: (screeningId: string) =>
    `${api_host}/screening/${screeningId}`,

  // flow
  createFlow: `${api_host}/flow/create`,
  listFlows: `${api_host}/flow/list`,
  getFlow: (flowId: string) => `${api_host}/flow/${flowId}`,
  updateFlow: (flowId: string) => `${api_host}/flow/${flowId}`,
  deleteFlow: (flowId: string) => `${api_host}/flow/${flowId}`,
  executeFlow: (flowId: string) => `${api_host}/flow/${flowId}/execute`,

  // app
  createApp: `${api_host}/app/create`,
  listApps: `${api_host}/app/list`,
  getApp: (appId: string) => `${api_host}/app/${appId}`,
  updateApp: (appId: string) => `${api_host}/app/${appId}`,
  deleteApp: (appId: string) => `${api_host}/app/${appId}`,

  // chat
  createConversation: `${api_host}/chat/conversation/create`,
  listConversations: `${api_host}/chat/conversation/list`,
  getConversation: (conversationId: string) =>
    `${api_host}/chat/conversation/${conversationId}`,
  deleteConversation: (conversationId: string) =>
    `${api_host}/chat/conversation/${conversationId}`,
  sendMessage: `${api_host}/chat/send`,
  getMessages: (conversationId: string) =>
    `${api_host}/chat/conversation/${conversationId}/messages`,

  // search
  semanticSearch: `${api_host}/search/semantic`,
  hybridSearch: `${api_host}/search/hybrid`,
  getSearchHistory: `${api_host}/search/history`,

  // agent
  createAgent: `${api_host}/agent/create`,
  listAgents: `${api_host}/agent/list`,
  getAgent: (agentId: string) => `${api_host}/agent/${agentId}`,
  updateAgent: (agentId: string) => `${api_host}/agent/${agentId}`,
  deleteAgent: (agentId: string) => `${api_host}/agent/${agentId}`,
  executeAgent: (agentId: string) => `${api_host}/agent/${agentId}/execute`,

  // analysis
  createAnalysis: `${api_host}/analysis/create`,
  listAnalyses: `${api_host}/analysis/list`,
  getAnalysis: (analysisId: string) => `${api_host}/analysis/${analysisId}`,
  deleteAnalysis: (analysisId: string) =>
    `${api_host}/analysis/${analysisId}`,

  // chunk
  createChunk: `${api_host}/chunk/create`,
  listChunks: `${api_host}/chunk/list`,
  getChunk: (chunkId: string) => `${api_host}/chunk/${chunkId}`,
  updateChunk: (chunkId: string) => `${api_host}/chunk/${chunkId}`,
  deleteChunk: (chunkId: string) => `${api_host}/chunk/${chunkId}`,

  // document viewer
  listDocuments: `${api_host}/document/list`,
  getDocument: (documentId: string) => `${api_host}/document/${documentId}`,
  deleteDocument: (documentId: string) =>
    `${api_host}/document/${documentId}`,
  updateDocument: (documentId: string) =>
    `${api_host}/document/${documentId}`,

  // dataset
  createDataset: `${api_host}/dataset/create`,
  listDatasets: `${api_host}/dataset/list`,
  getDataset: (datasetId: string) => `${api_host}/dataset/${datasetId}`,
  updateDataset: (datasetId: string) =>
    `${api_host}/dataset/${datasetId}`,
  deleteDataset: (datasetId: string) =>
    `${api_host}/dataset/${datasetId}`,

  // file manager
  uploadDocument: `${api_host}/file/upload`,
  listFileManagerDocuments: `${api_host}/file/documents`,
  getDocumentStats: `${api_host}/file/stats`,
};