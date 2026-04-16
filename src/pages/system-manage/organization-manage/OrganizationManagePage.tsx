import { Button, Card, Table, Tag, Space, Modal, Form, Input, Select, message } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined, UserAddOutlined } from '@ant-design/icons';
import { useState } from 'react';
import '../system-manage.css';

interface Organization {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  status: 'active' | 'inactive';
  createdAt: string;
}

interface Member {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'admin' | 'member' | 'guest';
  status: 'active' | 'pending';
  joinedAt: string;
}

const OrganizationManagePage = () => {
  const [organizations, setOrganizations] = useState<Organization[]>([
    {
      id: '1',
      name: '示例组织',
      description: '这是一个示例组织',
      memberCount: 25,
      status: 'active',
      createdAt: '2024-01-01',
    },
  ]);

  const [members, setMembers] = useState<Member[]>([
    {
      id: '1',
      name: '管理员',
      email: 'admin@example.com',
      role: 'owner',
      status: 'active',
      joinedAt: '2024-01-01',
    },
  ]);

  const [isOrgModalVisible, setIsOrgModalVisible] = useState(false);
  const [isMemberModalVisible, setIsMemberModalVisible] = useState(false);
  const [editingOrg, setEditingOrg] = useState<Organization | null>(null);
  const [orgForm] = Form.useForm();
  const [memberForm] = Form.useForm();

  const orgColumns = [
    {
      title: '组织名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: '成员数量',
      dataIndex: 'memberCount',
      key: 'memberCount',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'active' ? 'green' : 'default'}>
          {status === 'active' ? '活跃' : '停用'}
        </Tag>
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: Organization) => (
        <Space size="small">
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => handleEditOrg(record)}
          >
            编辑
          </Button>
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDeleteOrg(record.id)}
          >
            删除
          </Button>
        </Space>
      ),
    },
  ];

  const memberColumns = [
    {
      title: '姓名',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: '角色',
      dataIndex: 'role',
      key: 'role',
      render: (role: string) => {
        const roleMap: Record<string, { text: string; color: string }> = {
          owner: { text: '所有者', color: 'red' },
          admin: { text: '管理员', color: 'orange' },
          member: { text: '成员', color: 'blue' },
          guest: { text: '访客', color: 'default' },
        };
        const { text, color } = roleMap[role] || { text: role, color: 'default' };
        return <Tag color={color}>{text}</Tag>;
      },
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'active' ? 'green' : 'default'}>
          {status === 'active' ? '活跃' : '待定'}
        </Tag>
      ),
    },
    {
      title: '加入时间',
      dataIndex: 'joinedAt',
      key: 'joinedAt',
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: Member) => (
        <Space size="small">
          {record.role !== 'owner' && (
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={() => handleEditMember(record)}
            >
              编辑
            </Button>
          )}
          {record.role !== 'owner' && (
            <Button
              type="text"
              danger
              icon={<DeleteOutlined />}
              onClick={() => handleDeleteMember(record.id)}
            >
              移除
            </Button>
          )}
        </Space>
      ),
    },
  ];

  const handleEditOrg = (org: Organization) => {
    setEditingOrg(org);
    orgForm.setFieldsValue(org);
    setIsOrgModalVisible(true);
  };

  const handleDeleteOrg = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个组织吗？此操作不可恢复。',
      onOk: () => {
        setOrganizations(organizations.filter((o) => o.id !== id));
        message.success('删除成功');
      },
    });
  };

  const handleAddOrg = () => {
    setEditingOrg(null);
    orgForm.resetFields();
    setIsOrgModalVisible(true);
  };

  const handleOrgModalOk = () => {
    orgForm.validateFields().then((values) => {
      if (editingOrg) {
        setOrganizations(
          organizations.map((o) =>
            o.id === editingOrg.id ? { ...editingOrg, ...values } : o
          )
        );
        message.success('更新成功');
      } else {
        const newOrg: Organization = {
          ...values,
          id: Date.now().toString(),
          memberCount: 0,
          status: 'active',
          createdAt: new Date().toISOString().split('T')[0],
        };
        setOrganizations([...organizations, newOrg]);
        message.success('添加成功');
      }
      setIsOrgModalVisible(false);
    });
  };

  const handleEditMember = (member: Member) => {
    memberForm.setFieldsValue(member);
    setIsMemberModalVisible(true);
  };

  const handleDeleteMember = (id: string) => {
    Modal.confirm({
      title: '确认移除',
      content: '确定要移除这个成员吗？',
      onOk: () => {
        setMembers(members.filter((m) => m.id !== id));
        message.success('移除成功');
      },
    });
  };

  const handleAddMember = () => {
    memberForm.resetFields();
    setIsMemberModalVisible(true);
  };

  const handleMemberModalOk = () => {
    memberForm.validateFields().then((values) => {
      const newMember: Member = {
        ...values,
        id: Date.now().toString(),
        status: 'pending',
        joinedAt: new Date().toISOString().split('T')[0],
      };
      setMembers([...members, newMember]);
      message.success('邀请已发送');
      setIsMemberModalVisible(false);
    });
  };

  return (
    <div className="system-manage-page">
      <Card
        title="组织列表"
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAddOrg}>
            创建组织
          </Button>
        }
      >
        <Table
          dataSource={organizations}
          columns={orgColumns}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <Card
        title="成员管理"
        extra={
          <Button type="primary" icon={<UserAddOutlined />} onClick={handleAddMember}>
            邀请成员
          </Button>
        }
      >
        <Table
          dataSource={members}
          columns={memberColumns}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <Modal
        title={editingOrg ? '编辑组织' : '创建组织'}
        open={isOrgModalVisible}
        onOk={handleOrgModalOk}
        onCancel={() => setIsOrgModalVisible(false)}
      >
        <Form form={orgForm} layout="vertical">
          <Form.Item
            name="name"
            label="组织名称"
            rules={[{ required: true, message: '请输入组织名称' }]}
          >
            <Input placeholder="请输入组织名称" />
          </Form.Item>

          <Form.Item
            name="description"
            label="描述"
            rules={[{ required: true, message: '请输入描述' }]}
          >
            <Input.TextArea rows={4} placeholder="请输入组织描述" />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title="邀请成员"
        open={isMemberModalVisible}
        onOk={handleMemberModalOk}
        onCancel={() => setIsMemberModalVisible(false)}
      >
        <Form form={memberForm} layout="vertical">
          <Form.Item
            name="name"
            label="姓名"
            rules={[{ required: true, message: '请输入姓名' }]}
          >
            <Input placeholder="请输入姓名" />
          </Form.Item>

          <Form.Item
            name="email"
            label="邮箱"
            rules={[
              { required: true, message: '请输入邮箱' },
              { type: 'email', message: '请输入有效的邮箱地址' },
            ]}
          >
            <Input placeholder="请输入邮箱" />
          </Form.Item>

          <Form.Item
            name="role"
            label="角色"
            rules={[{ required: true, message: '请选择角色' }]}
          >
            <Select>
              <Select.Option value="admin">管理员</Select.Option>
              <Select.Option value="member">成员</Select.Option>
              <Select.Option value="guest">访客</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default OrganizationManagePage;
