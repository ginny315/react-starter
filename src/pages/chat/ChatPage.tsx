import { useState, useEffect, useRef } from 'react';
import { Button, Input, message, Spin, Empty, Tag } from 'antd';
import { Send, Plus, Settings as SettingsIcon, MoreHorizontal } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import type { ChangeEvent } from 'react';
import { chatService } from '@/services/chat-service';
import './ChatPage.css';

const { TextArea } = Input;

interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  reference?: any;
  created_at: string;
}

interface Conversation {
  id: string;
  name: string;
  dialog_id: string;
  message_count: number;
  created_at: string;
  updated_at: string;
}

interface Dialog {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  language?: string;
  created_at: string;
  updated_at: string;
}

export default function ChatPage() {
  const navigate = useNavigate();
  const { conversationId } = useParams();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentConversation, setCurrentConversation] = useState<Conversation | null>(null);
  const [dialogs, setDialogs] = useState<Dialog[]>([]);
  const [currentDialog, setCurrentDialog] = useState<Dialog | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showSettings, setShowSettings] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 加载对话列表
  useEffect(() => {
    loadConversations();
    loadDialogs();
  }, []);

  // 加载当前对话的消息
  useEffect(() => {
    if (conversationId) {
      loadConversationMessages(conversationId);
    } else {
      // 创建新对话
      handleNewConversation();
    }
  }, [conversationId]);

  // 自动滚动到底部
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadConversations = async () => {
    setLoading(true);
    try {
      if (currentDialog) {
        const { data } = await chatService.listConversations(currentDialog.id);
        setConversations(data);

        if (data.length > 0 && !conversationId) {
          navigate(`/chat/${data[0].id}`, { replace: true });
        }
      }
    } catch (error: any) {
      console.error('Failed to load conversations:', error);
      // 如果API调用失败，使用空数组
      setConversations([]);
    } finally {
      setLoading(false);
    }
  };

  const loadDialogs = async () => {
    try {
      const { data } = await chatService.listDialogs();
      setDialogs(data);

      // 默认选择第一个对话框
      if (data.length > 0 && !currentDialog) {
        setCurrentDialog(data[0]);
      }
    } catch (error: any) {
      console.error('Failed to load dialogs:', error);
      message.error('加载对话框失败');
      // 使用默认对话框作为后备
      const defaultDialog: Dialog = {
        id: 'default',
        name: '默认助手',
        description: '通用AI助手',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      setDialogs([defaultDialog]);
      setCurrentDialog(defaultDialog);
    }
  };

  const loadConversationMessages = async (id: string) => {
    setLoading(true);
    try {
      const response = await chatService.listMessages(id);
      setMessages(response.data);
    } catch (error: any) {
      console.error('Failed to load messages:', error);
      // 如果加载失败，显示空消息列表
      setMessages([]);
    } finally {
      setLoading(false);
    }
  };

  const handleNewConversation = async () => {
    try {
      if (!currentDialog) {
        message.warning('请先选择助手');
        return;
      }

      const { data } = await chatService.createConversation({
        dialog_id: currentDialog.id,
        name: '新对话',
      });
      navigate(`/chat/${data.id}`);
    } catch (error: any) {
      message.error(error.message || '创建对话失败');
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) {
      return;
    }

    if (!conversationId) {
      message.warning('请先创建对话');
      return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      conversation_id: conversationId,
      role: 'user',
      content: inputMessage,
      created_at: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage('');
    setSending(true);

    try {
      const response = await chatService.sendMessage({
        conversation_id: conversationId,
        message: inputMessage,
      });

      // 添加AI响应到消息列表
      if (response && response.data) {
        setMessages((prev) => [...prev, response.data]);
      }
      setSending(false);
    } catch (error: any) {
      console.error('Failed to send message:', error);
      message.error(error.message || '发送消息失败');
      setSending(false);
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setInputMessage(e.target.value);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleDeleteConversation = async (id: string) => {
    try {
      await chatService.deleteConversation([id]);

      setConversations((prev) => prev.filter((c) => c.id !== id));
      if (conversationId === id) {
        navigate('/chat');
      }
      message.success('删除成功');
    } catch (error: any) {
      console.error('Failed to delete conversation:', error);
      message.error(error.message || '删除失败');
    }
  };

  return (
    <div className="chat-page">
      {/* 侧边栏 */}
      <div className={`chat-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="chat-sidebar-header">
          <Button
            type="primary"
            icon={<Plus size={16} />}
            onClick={handleNewConversation}
            block
          >
            新对话
          </Button>
          <Button
            type="text"
            icon={<SettingsIcon size={16} />}
            onClick={() => setShowSettings(true)}
          />
        </div>

        <div className="chat-sidebar-content">
          {loading ? (
            <div className="chat-loading">
              <Spin />
            </div>
          ) : conversations.length === 0 ? (
            <Empty description="暂无对话" image={Empty.PRESENTED_IMAGE_SIMPLE} />
          ) : (
            <div className="conversation-list">
              {conversations.map((conversation) => (
                <div
                  key={conversation.id}
                  className={`conversation-item ${
                    conversationId === conversation.id ? 'active' : ''
                  }`}
                  onClick={() => navigate(`/chat/${conversation.id}`)}
                >
                  <div className="conversation-name">{conversation.name}</div>
                  <div className="conversation-meta">
                    <span>{conversation.message_count} 条消息</span>
                    <Button
                      type="text"
                      size="small"
                      icon={<MoreHorizontal size={14} />}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteConversation(conversation.id);
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 主聊天区域 */}
      <div className="chat-main">
        <div className="chat-header">
          <Button
            type="text"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? '‹' : '›'}
          </Button>
          <div className="chat-title">
            {currentDialog?.name || 'AI 助手'}
          </div>
        </div>

        <div className="chat-messages">
          {loading ? (
            <div className="chat-loading-full">
              <Spin tip="加载中..." />
            </div>
          ) : messages.length === 0 ? (
            <div className="chat-empty">
              <Empty
                description="开始新对话"
                image={Empty.PRESENTED_IMAGE_SIMPLE}
              />
            </div>
          ) : (
            <>
              {messages.map((msg) => (
                <div key={msg.id} className={`message ${msg.role}`}>
                  <div className="message-avatar">
                    {msg.role === 'user' ? '👤' : '🤖'}
                  </div>
                  <div className="message-content">
                    {msg.role === 'assistant' ? (
                      <div className="markdown-content">
                        {msg.content}
                      </div>
                    ) : (
                      <div className="text-content">{msg.content}</div>
                    )}
                  </div>
                </div>
              ))}
              {sending && (
                <div className="message assistant">
                  <div className="message-avatar">🤖</div>
                  <div className="message-content">
                    <Spin size="small" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        <div className="chat-input-area">
          <TextArea
            value={inputMessage}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder="输入消息... (Shift + Enter 换行)"
            autoSize={{ minRows: 1, maxRows: 6 }}
            disabled={sending}
          />
          <Button
            type="primary"
            icon={<Send size={16} />}
            onClick={handleSendMessage}
            disabled={!inputMessage.trim() || sending}
          >
            发送
          </Button>
        </div>
      </div>

      {/* 配置对话框 */}
      <ChatSettings visible={showSettings} onClose={() => setShowSettings(false)} />
    </div>
  );
}

// 设置对话框组件
function ChatSettings({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  return (
    <div
      className={`settings-dialog ${visible ? 'visible' : ''}`}
      onClick={onClose}
    >
      <div className="settings-dialog-content" onClick={(e) => e.stopPropagation()}>
        <h3>聊天设置</h3>
        <p>这里可以配置聊天参数和选项。</p>
        <Button onClick={onClose}>关闭</Button>
      </div>
    </div>
  );
}
