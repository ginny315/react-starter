import api from '@/utils/api';
import registerServer from '@/utils/register-server';
import request from '@/utils/request';

const { listLogs } = api;

const methods = {
  listLogs: {
    url: listLogs,
    method: 'get',
  },
} as const;

const logService = registerServer<keyof typeof methods>(methods, request);

export default logService;
