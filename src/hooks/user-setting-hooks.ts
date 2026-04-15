import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import userService from '@/services/user-service';
import authService from '@/services/auth-service';
import { message } from 'antd';
import { storage, sessionStorage as sessionStorageUtil } from '@/utils/storage';

// 用户信息接口
export interface UserInfo {
  sub: string;
  username: string;
  email?: string;
  avatar?: string;
  custom_data?: {
    role?: string;
    organizationMemberships?: Record<string, any>;
    [key: string]: any;
  };
  [key: string]: any;
}

// 获取用户信息
export const useFetchUserInfo = () => {
  return useQuery<UserInfo>({
    queryKey: ['fetchUserInfo'],
    queryFn: async () => {
      // 首先检查用户是否已登录（使用统一的 storage 工具）
      const rememberMe = storage.get<boolean>('remember_me');
      const targetStorage = rememberMe ? storage : sessionStorageUtil;

      const token = targetStorage.get<string>('auth_token');
      const userInfo = targetStorage.get<UserInfo>('user_info');

      // 如果没有 token，说明用户未登录
      if (!token) {
        throw new Error('未登录');
      }

      // 如果有用户信息，直接返回
      if (userInfo) {
        return userInfo;
      }

      // 这里应该调用真实的 API 获取用户信息
      // const { data } = await userService.getUserInfo();
      // return data.data;

      // 临时处理：如果有 token 但没有 userInfo，抛出错误
      throw new Error('用户信息不完整，请重新登录');
    },
    enabled: true, // 总是启用，在 queryFn 中检查登录状态
    staleTime: 5 * 60 * 1000, // 5分钟缓存
    retry: false, // 失败不重试
  });
};

// 更新用户信息
export const useUpdateUserInfo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: any) => {
      return await userService.updateProfile(params);
    },
    onSuccess: () => {
      message.success('更新成功');
      queryClient.invalidateQueries({ queryKey: ['fetchUserInfo'] });
    },
    onError: (error: any) => {
      message.error(error.message || '更新失败');
    },
  });
};

// 修改密码
export const useChangePassword = () => {
  const queryClient = useQueryClient();
  const { data: userInfo } = useFetchUserInfo();

  return useMutation({
    mutationFn: async (params: { oldPassword: string; newPassword: string }) => {
      if (!userInfo?.sub) {
        throw new Error('用户信息不存在');
      }
      return await userService.updatePassword(
        { ...params },
        userInfo.sub
      );
    },
    onSuccess: () => {
      message.success('密码修改成功，请重新登录');
      queryClient.invalidateQueries({ queryKey: ['fetchUserInfo'] });
      // 可以在这里触发退出登录
      setTimeout(() => {
        window.location.href = '/login';
      }, 1500);
    },
    onError: (error: any) => {
      message.error(error.message || '密码修改失败');
    },
  });
};

// 更新头像
export const useUpdateAvatar = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (_file: File) => {
      // 暂时使用 Mock 实现
      await new Promise(resolve => setTimeout(resolve, 500));
      return { success: true };
    },
    onSuccess: () => {
      message.success('头像更新成功');
      queryClient.invalidateQueries({ queryKey: ['fetchUserInfo'] });
    },
    onError: (error: any) => {
      message.error(error.message || '头像更新失败');
    },
  });
};

// 记录操作日志
export const useLogOperation = () => {
  return useMutation({
    mutationFn: async (params: {
      module: string;
      operation_type: string;
      operation_desc: string;
      status: string;
    }) => {
      return await authService.logOperation(params);
    },
    onError: (error: any) => {
      console.error('记录操作日志失败:', error);
    },
  });
};

// Update email
export const useUpdateEmail = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (_data: { email: string; password: string }) => {
      // TODO: Implement actual API call
      return Promise.resolve();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['fetchUserInfo'] });
      message.success('邮箱更新成功');
    },
    onError: (error: any) => {
      message.error(error.message || '邮箱更新失败');
    },
  });
};

// Update phone
export const useUpdatePhone = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (_data: { phone: string; code: string }) => {
      // TODO: Implement actual API call
      return Promise.resolve();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['fetchUserInfo'] });
      message.success('手机号更新成功');
    },
    onError: (error: any) => {
      message.error(error.message || '手机号更新失败');
    },
  });
};

// Create API key
export const useCreateApiKey = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { name: string; expiresIn?: number }) => {
      // TODO: Implement actual API call
      return Promise.resolve({ key: 'mock-api-key', name: data.name });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user', 'api-keys'] });
      message.success('API密钥创建成功');
    },
    onError: (error: any) => {
      message.error(error.message || 'API密钥创建失败');
    },
  });
};

// Delete API key
export const useDeleteApiKey = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (_keyId: string) => {
      // TODO: Implement actual API call
      return Promise.resolve();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user', 'api-keys'] });
      message.success('API密钥删除成功');
    },
    onError: (error: any) => {
      message.error(error.message || 'API密钥删除失败');
    },
  });
};

export default useFetchUserInfo;