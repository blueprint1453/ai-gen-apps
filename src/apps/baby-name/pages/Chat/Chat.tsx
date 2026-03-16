import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { apiConfigStorage, chatHistoryStorage } from '../../services/storage';
import { generateChatResponseStream } from '../../services/chat';
import ChatHistoryList from '../../components/ChatHistoryList/ChatHistoryList';
import styles from './Chat.module.css';

type MessageRole = 'user' | 'assistant';

interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: number;
  status?: 'sending' | 'error' | 'success';
  errorMessage?: string;
}

const Chat = () => {
  const navigate = useNavigate();
  const [currentSessionId, setCurrentSessionId] = useState<string>('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      role: 'assistant',
      content: '您好！我是宝宝起名助手，一位精通中国传统文化、诗词典故的起名大师。\n\n在这里，您可以像与一位博学的朋友交谈一样，通过对话的方式探讨起名事宜。比如您可以问：\n\n• "我想为姓张的男宝宝起名，喜欢诗词风格"\n• "宝宝是2025年5月出生的女孩，想要一个温婉的名字"\n• "帮我解释一下\'宇轩\'这个名字的文化内涵"\n\n请随意开始对话吧！',
      timestamp: Date.now()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [connectionError, setConnectionError] = useState<string | null>(null);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [isTipsExpanded, setIsTipsExpanded] = useState(false); // 折叠状态
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortStreamRef = useRef<(() => void) | null>(null);

  // 初始化会话：如果当前没有会话，创建一个新的
  useEffect(() => {
    const existingSessions = chatHistoryStorage.getAll();
    if (existingSessions.length > 0) {
      // 使用最近的一个会话
      const latestSession = existingSessions[0];
      setCurrentSessionId(latestSession.id);
      setMessages(latestSession.messages as ChatMessage[]);
    } else {
      // 创建新会话
      const newSessionId = chatHistoryStorage.createSession('新的起名对话');
      setCurrentSessionId(newSessionId);
      // 保存欢迎消息
      chatHistoryStorage.addMessage(newSessionId, 'assistant', messages[0].content);
    }
  }, []);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  useEffect(() => {
    inputRef.current?.focus();
  }, []);
  
  const handleSendMessage = async () => {
    if (!inputText.trim() || isLoading) return;
    
    const apiConfig = apiConfigStorage.get();
    if (!apiConfig.apiKey) {
      setConnectionError('请先配置 API Key。点击右上角设置按钮进行配置。');
      return;
    }
    
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: inputText.trim(),
      timestamp: Date.now(),
    };
    
    setMessages(prev => [...prev, userMessage]);
    
    // 保存用户消息到历史
    if (currentSessionId) {
      chatHistoryStorage.addMessage(currentSessionId, 'user', inputText.trim());
    }
    
    setInputText('');
    setIsLoading(true);
    setConnectionError(null);
    
    const assistantMessageId = `assistant-${Date.now()}`;
    const assistantMessage: ChatMessage = {
      id: assistantMessageId,
      role: 'assistant',
      content: '',
      timestamp: Date.now(),
      status: 'sending'
    };
    
    setMessages(prev => [...prev, assistantMessage]);
    
    const currentInput = inputText.trim();
    const currentMessages = [...messages];
    const sessionId = currentSessionId;
    
    try {
      const abort = await generateChatResponseStream(
        currentInput,
        currentMessages,
        // onChunk: 每收到一块数据时更新消息内容
        (_chunk: string, fullText: string) => {
          setMessages(prev => prev.map(msg =>
            msg.id === assistantMessageId
              ? { ...msg, content: fullText, status: 'sending' as const }
              : msg
          ));
        },
        // onDone: 流式传输完成
        (fullText: string) => {
          setMessages(prev => prev.map(msg =>
            msg.id === assistantMessageId
              ? { ...msg, content: fullText, status: 'success' as const, timestamp: Date.now() }
              : msg
          ));
          // 保存AI回复到历史
          if (sessionId) {
            chatHistoryStorage.addMessage(sessionId, 'assistant', fullText);
          }
          setIsLoading(false);
          abortStreamRef.current = null;
        },
        // onError: 流式传输出错
        (error: Error) => {
          const errorMsg = error.message || '请求失败，请稍后重试';
          setMessages(prev => prev.map(msg =>
            msg.id === assistantMessageId
              ? {
                  ...msg,
                  content: `抱歉，我遇到了一个错误：${errorMsg}`,
                  status: 'error' as const,
                  errorMessage: errorMsg,
                  timestamp: Date.now()
                }
              : msg
          ));
          if (errorMsg.includes('API Key') || errorMsg.includes('权限')) {
            setConnectionError(errorMsg);
          }
          setIsLoading(false);
          abortStreamRef.current = null;
        }
      );
      abortStreamRef.current = abort;
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : '请求失败，请稍后重试';
      setMessages(prev => prev.map(msg =>
        msg.id === assistantMessageId
          ? {
              ...msg,
              content: `抱歉，我遇到了一个错误：${errorMsg}`,
              status: 'error' as const,
              errorMessage: errorMsg,
              timestamp: Date.now()
            }
          : msg
      ));
      setIsLoading(false);
    }
  };
  
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.shiftKey) {
      e.preventDefault();
      setInputText(prev => prev + '\n');
    } else if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };
  
  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString('zh-CN', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };
  
  const handleClearChat = () => {
    // 删除当前会话
    if (currentSessionId) {
      chatHistoryStorage.removeSession(currentSessionId);
    }
    
    // 创建新会话
    const newSessionId = chatHistoryStorage.createSession('新的起名对话');
    setCurrentSessionId(newSessionId);
    
    const welcomeMessage = {
      id: 'welcome-1',
      role: 'assistant' as const,
      content: '您好！我是宝宝起名助手，一位精通中国传统文化、诗词典故的起名大师。\n\n在这里，您可以像与一位博学的朋友交谈一样，通过对话的方式探讨起名事宜。请随意开始对话吧！',
      timestamp: Date.now()
    };
    
    setMessages([welcomeMessage]);
    
    // 保存欢迎消息
    chatHistoryStorage.addMessage(newSessionId, 'assistant', welcomeMessage.content);
  };
  
  const handleUseTemplateForm = () => {
    navigate('/baby-name');
  };
  
  const handleViewHistory = () => {
    setShowHistoryModal(true);
  };
  
  const handleCloseHistoryModal = () => {
    setShowHistoryModal(false);
  };
  
  const handleSelectSession = (sessionId: string) => {
    const session = chatHistoryStorage.getSession(sessionId);
    if (session) {
      setCurrentSessionId(sessionId);
      setMessages(session.messages as ChatMessage[]);
      setShowHistoryModal(false);
    }
  };
  
  return (
    <>
      <div className={styles.chatContainer}>
        <div className={styles.chatHeader}>
          <div className={styles.headerTitle}>
            <span className={styles.headerIcon}>💬</span>
            <h1>起名对话模式</h1>
          </div>
          
          <div className={styles.headerActions}>
            <motion.button 
              className={styles.iconButton}
              onClick={handleViewHistory}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              data-tooltip="历史对话"
            >
              📚
            </motion.button>
            <motion.button 
              className={styles.iconButton}
              onClick={handleClearChat}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              data-tooltip="清空对话"
            >
              🔄
            </motion.button>
            <motion.button 
              className={styles.iconButton}
              onClick={handleUseTemplateForm}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              data-tooltip="使用模板表单"
            >
              📋
            </motion.button>
          </div>
        </div>
        
        {connectionError && (
          <motion.div 
            className={styles.connectionError}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className={styles.errorContent}>
              <span className={styles.errorIcon}>⚠️</span>
              <div>
                <p>{connectionError}</p>
                <p className={styles.errorHint}>
                  请检查网络连接或API配置，您可以在右上角设置中重新测试连接。
                </p>
              </div>
            </div>
          </motion.div>
        )}
        
        <div className={styles.chatMessages}>
          <AnimatePresence>
            {messages.map((message, index) => (
              <motion.div 
                key={message.id}
                className={`${styles.messageWrapper} ${
                  message.role === 'user' ? styles.userMessage : styles.assistantMessage
                }`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.3,
                  delay: index * 0.1 
                }}
              >
                <div className={styles.messageBubble}>
                  <div className={styles.messageHeader}>
                    <div className={styles.avatar}>
                      {message.role === 'user' ? '👤' : '🎓'}
                    </div>
                    <div className={styles.roleName}>
                      {message.role === 'user' ? '您' : '起名大师'}
                    </div>
                    <div className={styles.timestamp}>
                      {formatTime(message.timestamp)}
                    </div>
                  </div>
                  
                  <div className={styles.messageContent}>
                    {message.status === 'sending' && !message.content ? (
                      <div className={styles.loadingDots}>
                        <span>.</span><span>.</span><span>.</span>
                      </div>
                    ) : (
                      <div className={`${styles.contentText} ${message.status === 'sending' && message.content ? styles.streamingCursor : ''}`}>
                        {message.content.split('\n').map((line, i) => (
                          <p key={i}>{line}</p>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  {message.status === 'error' && message.errorMessage && (
                    <div className={styles.errorIndicator}>
                      <span className={styles.errorIconSmall}>⚠️</span>
                      <span className={styles.errorText}>发送失败: {message.errorMessage}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>
        
        <div className={styles.chatInputArea}>
          <div className={styles.inputWrapper}>
            <textarea
              ref={inputRef}
              className={styles.textInput}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="请输入您的问题或起名要求...（Shift+Enter换行，Enter发送）"
              rows={3}
              disabled={isLoading}
            />
            <div className={styles.inputActions}>
              <div className={styles.inputHints}>
                您可以说："为姓王的女孩起个文雅的名字" 或 "分析'明轩'这个名字的五行"
              </div>
              {isLoading ? (
                <motion.button
                  className={`${styles.sendButton} ${styles.stopButton}`}
                  onClick={() => {
                    if (abortStreamRef.current) {
                      abortStreamRef.current();
                      abortStreamRef.current = null;
                    }
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className={styles.stopIcon}>⏹️</span>
                  停止
                </motion.button>
              ) : (
                <motion.button
                  className={styles.sendButton}
                  onClick={handleSendMessage}
                  disabled={!inputText.trim()}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className={styles.sendIcon}>✉️</span>
                  发送
                </motion.button>
              )}
            </div>
          </div>
          
          <div className={`${styles.chatTips} ${isTipsExpanded ? styles.expanded : styles.collapsed}`}>
            <div 
              className={styles.tipsHeader}
              onClick={() => setIsTipsExpanded(!isTipsExpanded)}
            >
              <h3>
                <span className={styles.tipsIcon}>💡</span>
                对话建议
              </h3>
              <button 
                className={styles.toggleBtn}
                onClick={(e) => {
                  e.stopPropagation();
                  setIsTipsExpanded(!isTipsExpanded);
                }}
              >
                <span className={styles.toggleIcon}>▼</span>
              </button>
            </div>
            <div className={styles.tipsContent}>
              <ul>
                <li><strong>直接描述：</strong>"宝宝姓李，2026年3月出生，想要双字名"</li>
                <li><strong>风格偏好：</strong>"喜欢诗词风格，想要一个出自唐诗的名字"</li>
                <li><strong>细节咨询：</strong>"'雨桐'这个名字的八字五行如何？"</li>
                <li><strong>对比分析：</strong>"请比较'浩然'和'明轩'这两个名字的寓意"</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* 历史对话模态框 */}
      <AnimatePresence>
        {showHistoryModal && (
          <motion.div
            className={styles.historyModalOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseHistoryModal}
          >
            <motion.div
              className={styles.historyModalContent}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.historyModalHeader}>
                <h3>历史对话</h3>
                <button 
                  className={styles.closeHistoryModal}
                  onClick={handleCloseHistoryModal}
                >
                  ×
                </button>
              </div>
              <div className={styles.historyModalBody}>
                <ChatHistoryList
                  currentSessionId={currentSessionId}
                  onSelectSession={handleSelectSession}
                  onClose={handleCloseHistoryModal}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chat;