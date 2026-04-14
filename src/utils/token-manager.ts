// Token 管理工具
// 参考 sunera 项目的 authorization-util.ts

const STORAGE_KEYS = {
  TOKEN: 'auth_token',
  USER_INFO: 'user_info',
  REFRESH_TOKEN: 'refresh_token',
  TOKEN_EXPIRY: 'token_expiry',
};

class TokenManager {
  /**
   * 获取存储的 token
   */
  getToken(): string | null {
    return localStorage.getItem(STORAGE_KEYS.TOKEN);
  }

  /**
   * 设置 token
   */
  setToken(token: string, expiresIn?: number): void {
    localStorage.setItem(STORAGE_KEYS.TOKEN, token);

    if (expiresIn) {
      const expiryTime = Date.now() + expiresIn * 1000;
      localStorage.setItem(STORAGE_KEYS.TOKEN_EXPIRY, expiryTime.toString());
    }
  }

  /**
   * 获取用户信息
   */
  getUserInfo(): any | null {
    const userInfo = localStorage.getItem(STORAGE_KEYS.USER_INFO);
    if (userInfo) {
      try {
        return JSON.parse(userInfo);
      } catch (error) {
        console.error('Failed to parse user info:', error);
        return null;
      }
    }
    return null;
  }

  /**
   * 设置用户信息
   */
  setUserInfo(userInfo: any): void {
    localStorage.setItem(STORAGE_KEYS.USER_INFO, JSON.stringify(userInfo));
  }

  /**
   * 获取刷新 token
   */
  getRefreshToken(): string | null {
    return localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
  }

  /**
   * 设置刷新 token
   */
  setRefreshToken(token: string): void {
    localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, token);
  }

  /**
   * 检查 token 是否过期
   */
  isTokenExpired(): boolean {
    const expiryTime = localStorage.getItem(STORAGE_KEYS.TOKEN_EXPIRY);
    if (!expiryTime) {
      return false;
    }
    return Date.now() > parseInt(expiryTime, 10);
  }

  /**
   * 检查是否已认证
   */
  isAuthenticated(): boolean {
    const token = this.getToken();
    return !!token && !this.isTokenExpired();
  }

  /**
   * 清除所有认证信息
   */
  clear(): void {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
  }

  /**
   * 获取认证头
   */
  getAuthHeader(): string {
    const token = this.getToken();
    return token ? `Bearer ${token}` : '';
  }

  /**
   * 批量设置存储项
   */
  setItems(pairs: Record<string, string>): void {
    Object.entries(pairs).forEach(([key, value]) => {
      localStorage.setItem(key, value);
    });
  }

  /**
   * 获取存储项
   */
  getItem(key: string): string | null {
    return localStorage.getItem(key);
  }

  /**
   * 设置存储项
   */
  setItem(key: string, value: string): void {
    localStorage.setItem(key, value);
  }

  /**
   * 移除存储项
   */
  removeItem(key: string): void {
    localStorage.removeItem(key);
  }
}

// 导出单例实例
const tokenManager = new TokenManager();

export default tokenManager;
export { STORAGE_KEYS };