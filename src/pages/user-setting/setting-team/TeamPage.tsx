import { Card, Table, Tag, Button, Space, Modal, Form, Input, Select } from 'antd';
import { PlusOutlined, UserDeleteOutlined } from '@ant-design/icons';
import { useState } from 'react';

interface Member {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'member' | 'guest';
  status: 'active';
  joinedAt: string;
}

const TeamPage = () => {
  const [members] = useState<Member[]>([
    { id: '1', name: '管理员', email: 'admin@example.com', role: 'admin', status: 'active', joinedAt: '2024-01-01' },
    { id: '2', name: '用户A', email: 'usera@example.com', role: 'member', status: 'active', joinedAt: '2024-01-15' },
  ]);

  const columns = [
    { title: '姓名', dataIndex: 'name', key: 'name' },
    { title: '邮箱', dataIndex: 'email', key: 'email' },
    {
      title: '角色',
      dataIndex: 'role',
      key: 'role',
      render: (role: string) => {
        const roleMap: Record<string, { text: string; color: string }> = {
          admin: { text: '管理员', color: 'orange' },
          member: { text: '成员', color: 'blue' },
          guest: { text: '访客', color: 'default' },
        };
        const { text, color } = roleMap[role] || { text: role, color: 'default' };
        return <Tag color={color}>{text}</Tag>;
      },
    },
    { title: '加入时间', dataIndex: 'joinedAt', key: 'joinedAt' },
    {
      title: '操作',
      key: 'action',
      render: () => (
        <Space>
          <Button type="link" size="small">编辑</Button>
          <Button type="link" danger size="small" icon={<UserDeleteOutlined />}>移除</Button>
        </Space>
      ),
    },
  ];

  return (
    <Card
      title="团队成员"
      extra={<Button type="primary" icon={<PlusOutlined />}>邀请成员</Button>}
    >
      <Table dataSource={members} columns={columns} rowKey="id" pagination={false} />
    </Card>
  );
};

export default TeamPage;
