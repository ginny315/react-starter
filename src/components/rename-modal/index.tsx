import { Input, Modal, Form, message } from 'antd';
import { useEffect } from 'react';

interface RenameModalProps {
  visible: boolean;
  initialValue: string;
  title?: string;
  onOk: (name: string) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

export const RenameModal = ({
  visible,
  initialValue,
  title = '重命名',
  onOk,
  onCancel,
  loading = false,
}: RenameModalProps) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible) {
      form.setFieldsValue({ name: initialValue });
    }
  }, [visible, initialValue, form]);

  const handleOk = async () => {
    try {
      const name = form.getFieldValue('name');
      if (!name || name.trim() === '') {
        message.warning('名称不能为空');
        return;
      }
      await onOk(name.trim());
      form.resetFields();
    } catch (error) {
      console.error('重命名失败:', error);
    }
  };

  const handleCancel = () => {
    form.resetFields();
    onCancel();
  };

  return (
    <Modal
      title={title}
      open={visible}
      onOk={handleOk}
      onCancel={handleCancel}
      confirmLoading={loading}
      destroyOnClose
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="name"
          label="名称"
          rules={[{ required: true, message: '请输入名称' }]}
        >
          <Input
            placeholder="请输入名称"
            maxLength={100}
            showCount
            autoFocus
            onPressEnter={handleOk}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default RenameModal;
