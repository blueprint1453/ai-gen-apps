import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChatHistory } from '../../types';
import { chatHistoryStorage } from '../../services/storage';
import styles from './ChatHistoryList.module.css';

interface ChatHistoryListProps {
  /** 当前选中的会话ID */
  currentSessionId?: string;
  /** 选择会话的回调 */
  onSelectSession?: (sessionId: string) => void;
  /** 关闭弹窗的回调 */
  onClose?: () => void;
}

const ChatHistoryList = ({ currentSessionId, onSelectSession, onClose }: ChatHistoryListProps) => {
  const [sessions, setSessions] = useState<ChatHistory[]>([]);
  const [selectedId, setSelectedId] = useState<string>(currentSessionId || '');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // 加载会话列表
  useEffect(() => {
    refreshSessions();
  }, []);

  const refreshSessions = () => {
    const allSessions = chatHistoryStorage.getAll();
    setSessions(allSessions.sort((a, b) => b.updatedAt - a.updatedAt));
  };

  const handleSelectSession = (session: ChatHistory) => {
    setSelectedId(session.id);
    if (onSelectSession) {
      onSelectSession(session.id);
    }
    if (onClose) {
      onClose();
    }
  };

  const handleDeleteSession = (sessionId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    setConfirmDeleteId(sessionId);
  };

  const confirmDelete = () => {
    if (confirmDeleteId) {
      chatHistoryStorage.removeSession(confirmDeleteId);
      refreshSessions();
      setConfirmDeleteId(null);
      
      // 如果删除的是当前选中的会话，重置选中状态
      if (selectedId === confirmDeleteId) {
        setSelectedId('');
      }
    }
  };

  const cancelDelete = () => {
    setConfirmDeleteId(null);
  };

  const handleClearAll = () => {
    if (window.confirm('确定要清空所有聊天历史吗？此操作不可恢复。')) {
      chatHistoryStorage.clear();
      refreshSessions();
      setSelectedId('');
    }
  };

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const isToday = date.toDateString() === now.toDateString();
    
    if (isToday) {
      return `今天 ${date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}`;
    }
    
    const isYesterday = new Date(now.getTime() - 86400000).toDateString() === date.toDateString();
    if (isYesterday) {
      return `昨天 ${date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}`;
    }
    
    return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' });
  };

  const truncateTitle = (title: string, maxLength: number = 30) => {
    if (title.length <= maxLength) return title;
    return title.substring(0, maxLength) + '...';
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          <span className={styles.titleIcon}>📚</span>
          历史对话
        </h2>
        <p className={styles.subtitle}>共 {sessions.length} 个对话</p>
        
        {sessions.length > 0 && (
          <motion.button
            className={styles.clearAllButton}
            onClick={handleClearAll}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className={styles.clearAllIcon}>🗑️</span>
            清空所有
          </motion.button>
        )}
      </div>

      {sessions.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>📝</div>
          <h3 className={styles.emptyTitle}>暂无历史对话</h3>
          <p className={styles.emptyDescription}>
            您还没有开始任何对话。<br />
            开始一个新的对话后，它会自动保存到这里。
          </p>
        </div>
      ) : (
        <div className={styles.sessionsList}>
          {sessions.map((session, index) => (
            <motion.div
              key={session.id}
              className={`${styles.sessionItem} ${selectedId === session.id ? styles.selected : ''}`}
              onClick={() => handleSelectSession(session)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className={styles.sessionContent}>
                <div className={styles.sessionHeader}>
                  <div className={styles.sessionTitle}>
                    <span className={styles.sessionIcon}>💬</span>
                    {truncateTitle(session.title)}
                  </div>
                  <div className={styles.sessionMeta}>
                    <span className={styles.sessionTime}>{formatTime(session.updatedAt)}</span>
                    <span className={styles.sessionMessages}>
                      {session.messages.length} 条消息
                    </span>
                  </div>
                </div>
                
                <div className={styles.sessionPreview}>
                  {session.messages.length > 0 ? (
                    <>
                      <div className={styles.lastMessage}>
                        <span className={styles.previewSender}>
                          {session.messages[session.messages.length - 1].role === 'user' ? '您：' : '大师：'}
                        </span>
                        {session.messages[session.messages.length - 1].content.length > 60
                          ? session.messages[session.messages.length - 1].content.substring(0, 60) + '...'
                          : session.messages[session.messages.length - 1].content
                        }
                      </div>
                      <div className={styles.sessionStats}>
                        <span className={styles.statItem}>📅 {formatTime(session.createdAt)} 创建</span>
                      </div>
                    </>
                  ) : (
                    <div className={styles.noMessages}>暂无对话内容</div>
                  )}
                </div>
              </div>
              
              <div className={styles.sessionActions}>
                {confirmDeleteId === session.id ? (
                  <div className={styles.confirmDelete}>
                    <span className={styles.confirmText}>确定删除？</span>
                    <button 
                      className={styles.confirmYes}
                      onClick={confirmDelete}
                    >
                      是
                    </button>
                    <button 
                      className={styles.confirmNo}
                      onClick={cancelDelete}
                    >
                      否
                    </button>
                  </div>
                ) : (
                  <motion.button
                    className={styles.deleteButton}
                    onClick={(e) => handleDeleteSession(session.id, e)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <span className={styles.deleteIcon}>×</span>
                  </motion.button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
      
      {sessions.length > 0 && (
        <div className={styles.footer}>
          <p className={styles.footerText}>
            <span className={styles.footerIcon}>💾</span>
            最多保留最近 20 个对话，自动保存到本地。
          </p>
        </div>
      )}
    </div>
  );
};

export default ChatHistoryList;