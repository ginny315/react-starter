import api from '@/utils/api';
import registerServer from '@/utils/register-server';
import request from '@/utils/request';

const {
  login,
  logout,
  register,
  createRagflowAccount,
  operationLog,
} = api;

const methods = {
  login: {
    url: login,
    method: 'post',
  },
  logout: {
    url: logout,
    method: 'post',
  },
  register: {
    url: register,
    method: 'post',
  },
  createRagflowAccount: {
    url: createRagflowAccount,
    method: 'post',
  },
  logOperation: {
    url: operationLog,
    method: 'post',
  },
} as const;

const authService = registerServer<keyof typeof methods>(methods, request);

export default authService;