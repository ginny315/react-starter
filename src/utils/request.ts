import axios, { AxiosError, type AxiosRequestConfig, type AxiosResponse } from 'axios';
import { message } from 'antd';
import { API_CONFIG } from '@/config/api-config';
import { storage, sessionStorage as sessionStorageUtil } from '@/utils/storage';

// 创建 axios 实例
const request = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
});

// 请求拦截器
request.interceptors.request.use(
  (config) => {
    // 在这里可以添加 token - 使用统一的 storage 工具
    const rememberMe = storage.get<boolean>('remember_me');
    const targetStorage = rememberMe ? storage : sessionStorageUtil;
    const token = targetStorage.get<string>('auth_token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // 添加时间戳防止缓存
    if (config.method === 'get') {
      config.params = {
        ...config.params,
        _t: Date.now(),
      };
    }

    return config;
  },
  (error: AxiosError) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// 响应拦截器
request.interceptors.response.use(
  (response: AxiosResponse) => {
    const { data } = response;

    // 根据实际后端响应结构调整
    if (data.code === 0 || data.success === true) {
      return response;
    }

    // 处理业务错误
    if (data.code !== 0) {
      message.error(data.message || '请求失败');
      return Promise.reject(new Error(data.message || '请求失败'));
    }

    return response;
  },
  (error: AxiosError) => {
    // 处理 HTTP 错误状态码
    if (error.response) {
      const { status } = error.response;

      switch (status) {
        case 400:
          message.error('请求参数错误');
          break;
        case 401:
          message.error('未授权，请重新登录');
          // 可以在这里跳转到登录页
          // setTimeout(() => {
          //   window.location.href = '/login';
          // }, 1000);
          break;
        case 403:
          message.error('拒绝访问');
          break;
        case 404:
          message.error('请求资源不存在');
          break;
        case 500:
          message.error('服务器内部错误');
          break;
        case 502:
          message.error('网关错误');
          break;
        case 503:
          message.error('服务不可用');
          break;
        case 504:
          message.error('网关超时');
          break;
        default:
          message.error(`请求失败: ${status}`);
      }
    } else if (error.request) {
      // 请求已发出但没有收到响应
      message.error('网络错误，请检查网络连接');
    } else {
      // 请求配置错误
      message.error('请求配置错误');
    }

    return Promise.reject(error);
  }
);

// 封装常用的请求方法
export const get = <T = any>(url: string, config?: AxiosRequestConfig): Promise<T> => {
  return request.get(url, config);
};

export const post = <T = any>(
  url: string,
  data?: any,
  config?: AxiosRequestConfig
): Promise<T> => {
  return request.post(url, data, config);
};

export const put = <T = any>(
  url: string,
  data?: any,
  config?: AxiosRequestConfig
): Promise<T> => {
  return request.put(url, data, config);
};

export const del = <T = any>(
  url: string,
  config?: AxiosRequestConfig
): Promise<T> => {
  return request.delete(url, config);
};

export default request;
export { request }; // 添加命名导出，支持 import { request } 方式