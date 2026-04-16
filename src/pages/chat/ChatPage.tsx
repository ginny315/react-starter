import { useState, useEffect, useRef } from 'react';
import { Button, Input, message, Spin, Empty, Tag } from 'antd';
import { Send, Plus, Settings, MoreHorizontal } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import type { ChangeEvent } from 'react';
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
      // TODO: 调用真实API
      // const { data } = await chatService.listConversations(dialogId);
      // setConversations(data.data);

      // 临时使用模拟数据
      const mockConversations: Conversation[] = [
        {
          id: '1',
          name: '关于分子结构的讨论',
          dialog_id: 'default',
          message_count: 5,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ];
      setConversations(mockConversations);

      if (mockConversations.length > 0 && !conversationId) {
        navigate(`/chat/${mockConversations[0].id}`, { replace: true });
      }
    } catch (error: any) {
      message.error(error.message || '加载对话列表失败');
    } finally {
      setLoading(false);
    }
  };

  const loadDialogs = async () => {
    try {
      // TODO: 调用真实API
      // const { data } = await chatService.listDialogs();
      // setDialogs(data.data);

      // 临时使用模拟数据
      const mockDialogs: Dialog[] = [
        {
          id: 'default',
          name: '默认助手',
          description: '通用AI助手',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ];
      setDialogs(mockDialogs);
      setCurrentDialog(mockDialogs[0]);
    } catch (error: any) {
      console.error('加载助手列表失败:', error);
    }
  };

  const loadConversationMessages = async (id: string) => {
    setLoading(true);
    try {
      // TODO: 调用真实API
      // const { data } = await chatService.listMessages(id);
      // setMessages(data.data);

      // 临时使用模拟数据
      const mockMessages: Message[] = [
        {
          id: '1',
          conversation_id: id,
          role: 'user',
          content: '你好，请介绍一下分子预测功能',
          created_at: new Date().toISOString(),
        },
        {
          id: '2',
          conversation_id: id,
          role: 'assistant',
          content: '您好！分子预测功能可以帮助您：\n\n1. **分子性质预测** - 预测分子的各种物理化学性质\n2. **分子生成** - 基于目标性质生成新的分子结构\n3. **相似性搜索** - 找到与目标分子相似的其他分子\n\n请问您想了解哪方面的内容？',
          created_at: new Date().toISOString(),
        },
      ];
      setMessages(mockMessages);
    } catch (error: any) {
      message.error(error.message || '加载消息失败');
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

      // TODO: 调用真实API
      // const { data } = await chatService.createConversation({
      //   dialog_id: currentDialog.id,
      //   name: '新对话',
      // });
      // navigate(`/chat/${data.id}`);

      // 临时处理
      const newId = Date.now().toString();
      navigate(`/chat/${newId}`);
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
      // TODO: 调用真实API
      // const { data } = await chatService.sendMessage({
      //   conversation_id: conversationId,
      //   message: inputMessage,
      // });
      // setMessages((prev) => [...prev, data]);

      // 临时模拟响应
      setTimeout(() => {
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          conversation_id: conversationId,
          role: 'assistant',
          content: `我收到了您的问题："${inputMessage}"。\n\n这是一个模拟响应。在完整版本中，这里将连接真实的AI API进行对话。`,
          created_at: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, assistantMessage]);
        setSending(false);
      }, 1000);
    } catch (error: any) {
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
      // TODO: 调用真实API
      // await chatService.deleteConversation([id]);

      setConversations((prev) => prev.filter((c) => c.id !== id));
      if (conversationId === id) {
        navigate('/chat');
      }
      message.success('删除成功');
    } catch (error: any) {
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
            icon={<Settings size={16} />}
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
      {/* TODO: 实现配置对话框 */}
    </div>
  );
}
