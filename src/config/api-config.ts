/**
 * API 配置管理
 * 统一管理所有 API 端点和配置
 */

// 基础 API 配置
export const API_CONFIG = {
  // 基础路径
  BASE_URL: import.meta.env.VITE_API_BASE_URL || '/v1',
  LOGTO_URL: import.meta.env.VITE_LOGTO_BASE_URL || '/logto',
  API_VC: import.meta.env.VITE_API_VC || '/api_vc',

  // 超时配置
  TIMEOUT: 30000,

  // 重试配置
  RETRY_COUNT: 1,

  // 缓存配置
  STALE_TIME: 5 * 60 * 1000, // 5分钟
  CACHE_TIME: 10 * 60 * 1000, // 10分钟
} as const;

// API 端点配置
export const API_ENDPOINTS = {
  // User 相关
  user: {
    createRagflowAccount: `${API_CONFIG.BASE_URL}/user/auth_with_token`,
    login: `${API_CONFIG.BASE_URL}/user/login`,
    logout: `${API_CONFIG.BASE_URL}/user/logout`,
    register: `${API_CONFIG.BASE_URL}/user/register`,
    settingOriginal: `${API_CONFIG.BASE_URL}/user/setting`,
    setting: (userId: string) => `${API_CONFIG.LOGTO_URL}/api/users/${userId}`,
    userInfo: `${API_CONFIG.BASE_URL}/user/info`,
    tenantInfo: `${API_CONFIG.BASE_URL}/user/tenant_info`,
    setTenantInfo: `${API_CONFIG.BASE_URL}/user/set_tenant_info`,
    updatePwd: (userId: string) => `${API_CONFIG.LOGTO_URL}/v1/users/${userId}/password`,
    updateAvatar: (userId: string) => `${API_CONFIG.LOGTO_URL}/v1/users/${userId}/avatar`,
    getAvatar: `${API_CONFIG.LOGTO_URL}/v1/users/avatar/base64`,
    operationLog: `${API_CONFIG.LOGTO_URL}/v1/operation-log`,
    profileSetting: `${API_CONFIG.LOGTO_URL}/v1/users/profile`,
  },

  // Team 相关
  team: {
    addTenantUser: (tenantId: string) => `${API_CONFIG.BASE_URL}/tenant/${tenantId}/user`,
    listTenantUser: (tenantId: string) => `${API_CONFIG.BASE_URL}/tenant/${tenantId}/user/list`,
    deleteTenantUser: (tenantId: string, userId: string) =>
      `${API_CONFIG.BASE_URL}/tenant/${tenantId}/user/${userId}`,
    listTenant: `${API_CONFIG.BASE_URL}/tenant/list`,
    agreeTenant: (tenantId: string) => `${API_CONFIG.BASE_URL}/tenant/agree/${tenantId}`,
  },

  // LLM 相关
  llm: {
    factoriesList: `${API_CONFIG.BASE_URL}/llm/factories`,
    llmList: `${API_CONFIG.BASE_URL}/llm/list`,
    myLlm: `${API_CONFIG.BASE_URL}/llm/my_llms`,
    setApiKey: `${API_CONFIG.BASE_URL}/llm/set_api_key`,
    addLlm: `${API_CONFIG.BASE_URL}/llm/add_llm`,
    deleteLlm: `${API_CONFIG.BASE_URL}/llm/delete_llm`,
    deleteFactory: `${API_CONFIG.BASE_URL}/llm/delete_factory`,
  },

  // Organization 相关
  organization: {
    getOrgDepInfo: (orgId: string) => `${API_CONFIG.LOGTO_URL}/api/organizations/${orgId}`,
    deleteTenantOrganization: (tenantId: string, orgId: string) =>
      `${API_CONFIG.BASE_URL}/tenant/${tenantId}/organization/${orgId}`,
    updateTenantOrganizationRole: (tenantId: string, orgId: string) =>
      `${API_CONFIG.BASE_URL}/tenant/${tenantId}/organization/${orgId}/role`,
    removeOrganizationUser: (orgId: string, userId: string) =>
      `${API_CONFIG.LOGTO_URL}/api/organizations/${orgId}/users/${userId}`,
    inviteOrganizationUser: (orgId: string) =>
      `${API_CONFIG.LOGTO_URL}/api/organizations/${orgId}/users/invitations`,
    getOrganizationInvitation: (orgId: string, invitationId: string) =>
      `${API_CONFIG.LOGTO_URL}/api/organizations/${orgId}/users/invitations/${invitationId}`,
    cancelOrganizationInvitation: (orgId: string, invitationId: string) =>
      `${API_CONFIG.LOGTO_URL}/api/organizations/${orgId}/users/invitations/${invitationId}`,
    listOrganizationUsers: (orgId: string) =>
      `${API_CONFIG.LOGTO_URL}/api/organizations/${orgId}/users`,
    updateOrganizationUserRole: (orgId: string, userId: string) =>
      `${API_CONFIG.LOGTO_URL}/api/organizations/${orgId}/users/${userId}/role`,
    getOrganizationUserInfo: (userId: string) => `${API_CONFIG.LOGTO_URL}/api/users/${userId}`,
    createOrganizationUser: () => `${API_CONFIG.LOGTO_URL}/api/users`,
    organizationUserInfo: `${API_CONFIG.LOGTO_URL}/api/organizations/user-info`,
    getOrganizationRoleInfo: (orgId: string) =>
      `${API_CONFIG.LOGTO_URL}/api/organizations/${orgId}/roles`,
  },

  // Log 相关
  log: {
    listLogs: `${API_CONFIG.BASE_URL}/log/list`,
    createLog: `${API_CONFIG.BASE_URL}/log/create`,
    deleteLog: `${API_CONFIG.BASE_URL}/log/delete`,
    updateLog: `${API_CONFIG.BASE_URL}/log/update`,
  },

  // Knowledge 相关
  knowledge: {
    createKnowledgeBase: `${API_CONFIG.BASE_URL}/knowledge/create`,
    listKnowledgeBase: `${API_CONFIG.BASE_URL}/knowledge/list`,
    deleteKnowledgeBase: (kbId: string) => `${API_CONFIG.BASE_URL}/knowledge/${kbId}`,
    updateKnowledgeBase: (kbId: string) => `${API_CONFIG.BASE_URL}/knowledge/${kbId}`,
  },

  // Data 相关
  data: {
    uploadFile: `${API_CONFIG.BASE_URL}/data/upload`,
    listFiles: `${API_CONFIG.BASE_URL}/data/list`,
    deleteFile: (fileId: string) => `${API_CONFIG.BASE_URL}/data/${fileId}`,
    downloadFile: (fileId: string) => `${API_CONFIG.BASE_URL}/data/${fileId}/download`,
  },

  // Task 相关
  task: {
    createTask: `${API_CONFIG.BASE_URL}/task/create`,
    listTasks: `${API_CONFIG.BASE_URL}/task/list`,
    deleteTask: (taskId: string) => `${API_CONFIG.BASE_URL}/task/${taskId}`,
    updateTask: (taskId: string) => `${API_CONFIG.BASE_URL}/task/${taskId}`,
    getTaskDetail: (taskId: string) => `${API_CONFIG.BASE_URL}/task/${taskId}/detail`,
  },

  // Flow 相关
  flow: {
    createFlow: `${API_CONFIG.BASE_URL}/flow/create`,
    listFlows: `${API_CONFIG.BASE_URL}/flow/list`,
    getFlow: (flowId: string) => `${API_CONFIG.BASE_URL}/flow/${flowId}`,
    updateFlow: (flowId: string) => `${API_CONFIG.BASE_URL}/flow/${flowId}`,
    deleteFlow: (flowId: string) => `${API_CONFIG.BASE_URL}/flow/${flowId}`,
    executeFlow: (flowId: string) => `${API_CONFIG.BASE_URL}/flow/${flowId}/execute`,
  },

  // Chat 相关
  chat: {
    createConversation: `${API_CONFIG.BASE_URL}/chat/conversation/create`,
    listConversations: `${API_CONFIG.BASE_URL}/chat/conversation/list`,
    getConversation: (conversationId: string) =>
      `${API_CONFIG.BASE_URL}/chat/conversation/${conversationId}`,
    deleteConversation: (conversationId: string) =>
      `${API_CONFIG.BASE_URL}/chat/conversation/${conversationId}`,
    sendMessage: `${API_CONFIG.BASE_URL}/chat/send`,
    getMessages: (conversationId: string) =>
      `${API_CONFIG.BASE_URL}/chat/conversation/${conversationId}/messages`,
  },

  // Agent 相关
  agent: {
    createAgent: `${API_CONFIG.BASE_URL}/agent/create`,
    listAgents: `${API_CONFIG.BASE_URL}/agent/list`,
    getAgent: (agentId: string) => `${API_CONFIG.BASE_URL}/agent/${agentId}`,
    updateAgent: (agentId: string) => `${API_CONFIG.BASE_URL}/agent/${agentId}`,
    deleteAgent: (agentId: string) => `${API_CONFIG.BASE_URL}/agent/${agentId}`,
    executeAgent: (agentId: string) => `${API_CONFIG.BASE_URL}/agent/${agentId}/execute`,
  },
} as const;

// 导出旧的 API 配置以保持向后兼容
export default API_ENDPOINTS;
