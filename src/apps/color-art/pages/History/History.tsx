import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { db } from '@color-art/services/database';
import type { HistoryRecord, Color, Gradient, Shadow } from '@color-art/types/index';
import styles from './History.module.css';

type FilterType = 'all' | 'color' | 'gradient' | 'shadow';

const History = () => {
  const [history, setHistory] = useState<HistoryRecord[]>([]);
  const [filteredHistory, setFilteredHistory] = useState<HistoryRecord[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    loadHistory();
  }, []);

  useEffect(() => {
    filterHistory();
  }, [history, filter]);

  const loadHistory = async () => {
    const allHistory = await db.history.toArray();
    setHistory(allHistory.sort((a, b) => b.timestamp - a.timestamp));
  };

  const filterHistory = () => {
    if (filter === 'all') {
      setFilteredHistory(history);
    } else {
      setFilteredHistory(history.filter((item) => item.type === filter));
    }
  };

  const handleDelete = async (id: string) => {
    await db.history.delete(id);
    await loadHistory();
    showToastMessage('已删除记录');
  };

  const handleCopy = async (record: HistoryRecord) => {
    let text = '';
    
    if (record.type === 'color') {
      const color = record.data as Color;
      text = color.hex;
    } else if (record.type === 'gradient') {
      const gradient = record.data as Gradient;
      const stops = gradient.stops
        .map((stop) => `${stop.color} ${stop.position}%`)
        .join(', ');
      text = gradient.type === 'radial'
        ? `radial-gradient(circle, ${stops})`
        : `linear-gradient(${gradient.direction}, ${stops})`;
    } else if (record.type === 'shadow') {
      const shadow = record.data as Shadow;
      const inset = shadow.inset ? 'inset ' : '';
      text = `${inset}${shadow.offsetX}px ${shadow.offsetY}px ${shadow.blur}px ${shadow.spread}px ${shadow.color}`;
    }

    try {
      await navigator.clipboard.writeText(text);
      showToastMessage('已复制到剪贴板');
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleClearAll = async () => {
    if (window.confirm('确定要清空所有历史记录吗？此操作不可恢复。')) {
      await db.history.clear();
      await loadHistory();
      showToastMessage('已清空所有历史记录');
    }
  };

  const showToastMessage = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const groupByDate = (records: HistoryRecord[]) => {
    const groups: { [key: string]: HistoryRecord[] } = {};
    
    records.forEach((record) => {
      const date = new Date(record.timestamp).toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
      
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(record);
    });
    
    return groups;
  };

  const getTypeLabel = (type: string) => {
    const labels = {
      color: '颜色',
      gradient: '渐变',
      shadow: '阴影',
    };
    return labels[type as keyof typeof labels] || type;
  };

  const renderCard = (record: HistoryRecord) => {
    const data = record.data as Color | Gradient | Shadow;
    const time = new Date(record.timestamp).toLocaleTimeString('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
    });

    return (
      <motion.div
        key={record.id}
        className={styles.card}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
      >
        <div className={styles.cardPreview}>
          {record.type === 'color' && (
            <div
              className={styles.colorPreview}
              style={{ background: (data as Color).hex }}
            />
          )}
          {record.type === 'gradient' && (
            <div
              className={styles.gradientPreview}
              style={{
                background: (() => {
                  const gradient = data as Gradient;
                  const stops = gradient.stops
                    .map((stop) => `${stop.color} ${stop.position}%`)
                    .join(', ');
                  return gradient.type === 'radial'
                    ? `radial-gradient(circle, ${stops})`
                    : `linear-gradient(${gradient.direction}, ${stops})`;
                })(),
              }}
            />
          )}
          {record.type === 'shadow' && (
            <div className={styles.shadowPreview}>
              <div
                className={styles.shadowBox}
                style={{
                  boxShadow: (() => {
                    const shadow = data as Shadow;
                    const inset = shadow.inset ? 'inset ' : '';
                    return `${inset}${shadow.offsetX}px ${shadow.offsetY}px ${shadow.blur}px ${shadow.spread}px ${shadow.color}`;
                  })(),
                }}
              />
            </div>
          )}
        </div>
        <div className={styles.cardContent}>
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>{data.name}</h3>
            <span className={styles.cardType}>{getTypeLabel(record.type)}</span>
          </div>
          <p className={styles.cardTime}>{time}</p>
          <div className={styles.cardActions}>
            <button
              className={`${styles.actionButton} ${styles.copyButton}`}
              onClick={() => handleCopy(record)}
            >
              <span>📋</span>
              <span>复制</span>
            </button>
            <button
              className={`${styles.actionButton} ${styles.deleteButton}`}
              onClick={() => handleDelete(record.id)}
            >
              <span>🗑️</span>
              <span>删除</span>
            </button>
          </div>
        </div>
      </motion.div>
    );
  };

  const groupedHistory = groupByDate(filteredHistory);

  return (
    <div className={styles.history}>
      <div className={styles.header}>
        <motion.h1
          className={styles.title}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 100 }}
        >
          📜 历史记录
        </motion.h1>
        <motion.p
          className={styles.subtitle}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          查看你的提取历史，快速重用之前的操作
        </motion.p>
      </div>

      {history.length > 0 && (
        <motion.div
          className={styles.controls}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className={styles.filterButtons}>
            <button
              className={`${styles.filterButton} ${filter === 'all' ? styles.active : ''}`}
              onClick={() => setFilter('all')}
            >
              全部 ({history.length})
            </button>
            <button
              className={`${styles.filterButton} ${filter === 'color' ? styles.active : ''}`}
              onClick={() => setFilter('color')}
            >
              颜色 ({history.filter((h) => h.type === 'color').length})
            </button>
            <button
              className={`${styles.filterButton} ${filter === 'gradient' ? styles.active : ''}`}
              onClick={() => setFilter('gradient')}
            >
              渐变 ({history.filter((h) => h.type === 'gradient').length})
            </button>
            <button
              className={`${styles.filterButton} ${filter === 'shadow' ? styles.active : ''}`}
              onClick={() => setFilter('shadow')}
            >
              阴影 ({history.filter((h) => h.type === 'shadow').length})
            </button>
          </div>
          <button className={styles.clearButton} onClick={handleClearAll}>
            清空全部
          </button>
        </motion.div>
      )}

      {filteredHistory.length > 0 ? (
        <motion.div
          className={styles.timeline}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {Object.entries(groupedHistory).map(([date, records], index) => (
            <div key={date} className={styles.timelineItem}>
              <motion.div
                className={styles.dateGroup}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <span className={styles.dateLabel}>{date}</span>
              </motion.div>
              <div className={styles.itemsGrid}>
                <AnimatePresence>
                  {records.map((record) => renderCard(record))}
                </AnimatePresence>
              </div>
            </div>
          ))}
        </motion.div>
      ) : (
        <motion.div
          className={styles.emptyState}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className={styles.emptyIcon}>📜</div>
          <h2 className={styles.emptyTitle}>
            {history.length === 0 ? '还没有历史记录' : '没有找到匹配的记录'}
          </h2>
          <p className={styles.emptyText}>
            {history.length === 0
              ? '开始使用颜色提取工具，你的操作历史会自动保存在这里'
              : '试试其他筛选条件'}
          </p>
        </motion.div>
      )}

      <AnimatePresence>
        {showToast && (
          <motion.div
            className={styles.toast}
            initial={{ opacity: 0, y: 50, scale: 0.3 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
          >
            <span>✓</span>
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default History;
