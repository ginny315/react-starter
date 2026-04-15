/**
 * 类型安全的 localStorage 封装
 * 提供类型安全的存储操作和错误处理
 */

export type StorageType = 'localStorage' | 'sessionStorage';

interface StorageOptions {
  prefix?: string;
  expire?: number; // 过期时间（毫秒）
}

class Storage {
  private prefix: string;
  private storage: StorageType;

  constructor(storageType: StorageType = 'localStorage', options: StorageOptions = {}) {
    this.storage = storageType;
    this.prefix = options.prefix || 'app_';

    // 检查浏览器是否支持该存储类型
    if (typeof window === 'undefined') {
      console.warn('Storage is not supported in this environment');
      return;
    }

    const storage = window[storageType];
    if (!storage) {
      console.warn(`${storageType} is not available`);
    }
  }

  /**
   * 获取完整的存储键
   */
  private getKey(key: string): string {
    return `${this.prefix}${key}`;
  }

  /**
   * 获取存储对象
   */
  private getStorage(): globalThis.Storage | null {
    if (typeof window === 'undefined') return null;
    return window[this.storage];
  }

  /**
   * 设置值
   */
  set<T>(key: string, value: T, options: StorageOptions = {}): boolean {
    try {
      const storage = this.getStorage();
      if (!storage) return false;

      const fullKey = this.getKey(key);
      const data = {
        value,
        expire: options.expire ? Date.now() + options.expire : null,
      };

      storage.setItem(fullKey, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error('Storage set error:', error);
      return false;
    }
  }

  /**
   * 获取值
   */
  get<T>(key: string): T | null {
    try {
      const storage = this.getStorage();
      if (!storage) return null;

      const fullKey = this.getKey(key);
      const item = storage.getItem(fullKey);

      if (!item) return null;

      const data = JSON.parse(item);

      // 检查是否过期
      if (data.expire && Date.now() > data.expire) {
        this.remove(key);
        return null;
      }

      return data.value as T;
    } catch (error) {
      console.error('Storage get error:', error);
      return null;
    }
  }

  /**
   * 删除值
   */
  remove(key: string): boolean {
    try {
      const storage = this.getStorage();
      if (!storage) return false;

      const fullKey = this.getKey(key);
      storage.removeItem(fullKey);
      return true;
    } catch (error) {
      console.error('Storage remove error:', error);
      return false;
    }
  }

  /**
   * 清空所有值
   */
  clear(): boolean {
    try {
      const storage = this.getStorage();
      if (!storage) return false;

      // 只清空带有前缀的键
      const keys = Object.keys(storage);
      keys.forEach(key => {
        if (key.startsWith(this.prefix)) {
          storage.removeItem(key);
        }
      });

      return true;
    } catch (error) {
      console.error('Storage clear error:', error);
      return false;
    }
  }

  /**
   * 检查键是否存在
   */
  has(key: string): boolean {
    try {
      const storage = this.getStorage();
      if (!storage) return false;

      const fullKey = this.getKey(key);
      return storage.getItem(fullKey) !== null;
    } catch (error) {
      console.error('Storage has error:', error);
      return false;
    }
  }

  /**
   * 获取所有键
   */
  keys(): string[] {
    try {
      const storage = this.getStorage();
      if (!storage) return [];

      const allKeys = Object.keys(storage);
      return allKeys
        .filter(key => key.startsWith(this.prefix))
        .map(key => key.replace(this.prefix, ''));
    } catch (error) {
      console.error('Storage keys error:', error);
      return [];
    }
  }

  /**
   * 获取存储大小（近似值）
   */
  getSize(): number {
    try {
      const storage = this.getStorage();
      if (!storage) return 0;

      let size = 0;
      const keys = Object.keys(storage);

      keys.forEach(key => {
        if (key.startsWith(this.prefix)) {
          size += storage.getItem(key)?.length || 0;
        }
      });

      return size;
    } catch (error) {
      console.error('Storage get size error:', error);
      return 0;
    }
  }
}

// 创建默认实例
const localStorageInstance = new Storage('localStorage', { prefix: 'app_' });
const sessionStorageInstance = new Storage('sessionStorage', { prefix: 'app_session_' });

// 导出类以供自定义使用
export { Storage };

// 便捷方法 - 使用 localStorage 作为默认
export const storage = {
  set: <T>(key: string, value: T, options?: StorageOptions) => localStorageInstance.set<T>(key, value, options),
  get: <T>(key: string) => localStorageInstance.get<T>(key),
  remove: (key: string) => localStorageInstance.remove(key),
  clear: () => localStorageInstance.clear(),
  has: (key: string) => localStorageInstance.has(key),
  keys: () => localStorageInstance.keys(),
  getSize: () => localStorageInstance.getSize(),
};

// sessionStorage 便捷方法
export const sessionStorage = {
  set: <T>(key: string, value: T, options?: StorageOptions) => sessionStorageInstance.set<T>(key, value, options),
  get: <T>(key: string) => sessionStorageInstance.get<T>(key),
  remove: (key: string) => sessionStorageInstance.remove(key),
  clear: () => sessionStorageInstance.clear(),
  has: (key: string) => sessionStorageInstance.has(key),
  keys: () => sessionStorageInstance.keys(),
  getSize: () => sessionStorageInstance.getSize(),
};

export default storage;
