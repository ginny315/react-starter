/**
 * 莫兰迪主题按钮组件示例
 * 展示不同类型的按钮样式
 */
import React from 'react';
import { Button, Space, Divider } from 'antd';
import { COLORS } from '@/utils/theme';

const ButtonExample = () => {
  return (
    <div className="button-example">
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        {/* 基础按钮 */}
        <div>
          <h3>基础按钮</h3>
          <Space wrap>
            <Button type="primary">主要按钮</Button>
            <Button>默认按钮</Button>
            <Button type="dashed">虚线按钮</Button>
            <Button type="link">链接按钮</Button>
            <Button type="primary" danger>危险按钮</Button>
          </Space>
        </div>

        <Divider />

        {/* 禁用状态 */}
        <div>
          <h3>禁用状态</h3>
          <Space wrap>
            <Button type="primary" disabled>主要按钮</Button>
            <Button disabled>默认按钮</Button>
            <Button type="dashed" disabled>虚线按钮</Button>
            <Button type="link" disabled>链接按钮</Button>
          </Space>
        </div>

        <Divider />

        {/* 不同尺寸 */}
        <div>
          <h3>按钮尺寸</h3>
          <Space>
            <Button type="primary" size="large">大按钮</Button>
            <Button type="primary">默认按钮</Button>
            <Button type="primary" size="small">小按钮</Button>
          </Space>
        </div>

        <Divider />

        {/* 加载状态 */}
        <div>
          <h3>加载状态</h3>
          <Space>
            <Button type="primary" loading>加载中</Button>
            <Button type="primary" loading size="large">加载中</Button>
          </Space>
        </div>

        <Divider />

        {/* 图标按钮 */}
        <div>
          <h3>图标按钮</h3>
          <Space>
            <Button type="primary" icon={<span>🔍</span>}>
              搜索
            </Button>
            <Button icon={<span>⬇️</span>}>
              下载
            </Button>
            <Button type="dashed" icon={<span>📤</span>}>
              上传
            </Button>
          </Space>
        </div>

        <Divider />

        {/* 按钮组 */}
        <div>
          <h3>按钮组</h3>
          <Space>
            <Button type="primary">确认</Button>
            <Button>取消</Button>
            <Button type="dashed">重置</Button>
          </Space>
        </div>

        <Divider />

        {/* 莫兰迪色按钮 */}
        <div>
          <h3>莫兰迪色按钮</h3>
          <Space wrap>
            <Button
              style={{
                background: COLORS.morandiBlue,
                borderColor: COLORS.morandiBlue,
                color: 'white',
              }}
            >
              莫兰迪蓝
            </Button>
            <Button
              style={{
                background: COLORS.morandiGreen,
                borderColor: COLORS.morandiGreen,
                color: 'white',
              }}
            >
              莫兰迪绿
            </Button>
            <Button
              style={{
                background: COLORS.morandiPink,
                borderColor: COLORS.morandiPink,
                color: 'white',
              }}
            >
              莫兰迪粉
            </Button>
            <Button
              style={{
                background: COLORS.morandiLavender,
                borderColor: COLORS.morandiLavender,
                color: 'white',
              }}
            >
              莫兰迪紫
            </Button>
          </Space>
        </div>
      </Space>
    </div>
  );
};

export default ButtonExample;
