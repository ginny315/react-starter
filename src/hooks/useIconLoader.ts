import { useState, useEffect } from 'react';
import { loadIcon } from '@/utils/icon-loader';

/**
 * 自定义 Hook 用于动态加载 Ant Design 图标
 * @param iconNames 图标名称数组
 * @returns 包含图标组件的对象，键为图标名称
 */
export function useIconLoader(...iconNames: string[]) {
  const [icons, setIcons] = useState<Record<string, React.ComponentType<any> | null>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const loadIcons = async () => {
      const loadedIcons: Record<string, React.ComponentType<any> | null> = {};

      for (const iconName of iconNames) {
        try {
          const icon = await loadIcon(iconName);
          if (isMounted) {
            loadedIcons[iconName] = icon;
          }
        } catch (error) {
          console.error(`Failed to load icon: ${iconName}`, error);
          if (isMounted) {
            loadedIcons[iconName] = null;
          }
        }
      }

      if (isMounted) {
        setIcons(loadedIcons);
        setLoading(false);
      }
    };

    loadIcons();

    return () => {
      isMounted = false;
    };
  }, [...iconNames]);

  return { icons, loading };
}
