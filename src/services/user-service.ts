import api from '@/utils/api';
import registerServer from '@/utils/register-server';
import request from '@/utils/request';

const {
  user_info,
  tenant_info,
  set_tenant_info,
  setting_original,
  profileSetting,
} = api;

// 暂时移除带参数的 API 端点，简化服务注册
const methods = {
  getUserInfo: {
    url: user_info,
    method: 'get',
  },
  getTenantInfo: {
    url: tenant_info,
    method: 'get',
  },
  setTenantInfo: {
    url: set_tenant_info,
    method: 'post',
  },
  getSetting: {
    url: setting_original,
    method: 'get',
  },
  updateSetting: {
    url: setting_original,
    method: 'put',
  },
  updatePassword: {
    url: '/logto/v1/users/:userId/password', // 占位符，实际调用时会替换
    method: 'put',
  },
  updateProfile: {
    url: profileSetting,
    method: 'put',
  },
  updateEmail: {
    url: '/api/v1/user/email',
    method: 'put',
  },
  updatePhone: {
    url: '/api/v1/user/phone',
    method: 'put',
  },
  createApiKey: {
    url: '/api/v1/user/api-keys',
    method: 'post',
  },
  deleteApiKey: {
    url: '/api/v1/user/api-keys/:keyId',
    method: 'delete',
  },
} as const;

const userService = registerServer<keyof typeof methods>(methods, request);

export default userService;