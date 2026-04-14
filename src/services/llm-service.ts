import api from '@/utils/api';
import registerServer from '@/utils/register-server';
import request from '@/utils/request';

const {
  factories_list,
  llm_list,
  my_llm,
  set_api_key,
  add_llm,
  delete_llm,
  deleteFactory,
} = api;

const methods = {
  getFactoriesList: {
    url: factories_list,
    method: 'get',
  },
  getLlmList: {
    url: llm_list,
    method: 'get',
  },
  getMyLlms: {
    url: my_llm,
    method: 'get',
  },
  setApiKey: {
    url: set_api_key,
    method: 'post',
  },
  addLlm: {
    url: add_llm,
    method: 'post',
  },
  deleteLlm: {
    url: delete_llm,
    method: 'post',
  },
  deleteFactory: {
    url: deleteFactory,
    method: 'delete',
  },
} as const;

const llmService = registerServer<keyof typeof methods>(methods, request);

export default llmService;