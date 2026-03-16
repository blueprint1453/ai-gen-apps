import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { NamingRecord, FavoriteItem } from '../../types';
import { historyStorage, favoriteStorage } from '../../services/storage';
import styles from './History.module.css';

const History = () => {
  const navigate = useNavigate();
  const [records, setRecords] = useState<NamingRecord[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    setRecords(historyStorage.getAll());
  }, []);

  const handleDelete = (id: string) => {
    historyStorage.remove(id);
    setRecords(historyStorage.getAll());
  };

  const handleClearAll = () => {
    if (confirm('确定清空全部历史记录吗？')) {
      historyStorage.clear();
      setRecords([]);
    }
  };

  const handleFavorite = (record: NamingRecord, nameId: string) => {
    const name = record.results.find(n => n.id === nameId);
    if (!name) return;
    if (favoriteStorage.isFavorited(name.fullName)) return;
    const item: FavoriteItem = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      name,
      form: record.form,
      createdAt: Date.now(),
      note: '',
    };
    favoriteStorage.add(item);
    // 触发小反馈
    alert(`「${name.fullName}」已收藏`);
  };

  const formatDate = (ts: number) => {
    const d = new Date(ts);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };

  const genderLabel = (g: string) => g === 'male' ? '男宝宝' : g === 'female' ? '女宝宝' : '不限';

  if (records.length === 0) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>📝</div>
        <h2 className={styles.emptyTitle}>暂无历史记录</h2>
        <p className={styles.emptyText}>每次起名的结果都会自动保存</p>
        <button className={styles.goHomeBtn} onClick={() => navigate('/baby-name')}>
          去起名
        </button>
      </div>
    );
  }

  return (
    <motion.div
      className={styles.history}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className={styles.header}>
        <h1 className={styles.title}>起名历史</h1>
        <div className={styles.headerActions}>
          <span className={styles.count}>共 {records.length} 条记录</span>
          <button className={styles.clearBtn} onClick={handleClearAll}>
            清空全部
          </button>
        </div>
      </div>

      <div className={styles.list}>
        <AnimatePresence>
          {records.map((record) => (
            <motion.div
              key={record.id}
              className={styles.card}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <div
                className={styles.cardHeader}
                onClick={() => setExpandedId(expandedId === record.id ? null : record.id)}
              >
                <div className={styles.cardInfo}>
                  <span className={styles.cardDate}>{formatDate(record.createdAt)}</span>
                  <span className={styles.cardSummary}>
                    {record.form.surname}姓 · {genderLabel(record.form.gender)}
                  </span>
                </div>
                <div className={styles.cardNames}>
                  {record.results.map(n => (
                    <span key={n.id} className={styles.nameTag}>{n.fullName}</span>
                  ))}
                </div>
                <div className={styles.cardRight}>
                  <span className={styles.expandIcon}>
                    {expandedId === record.id ? '▲' : '▼'}
                  </span>
                  <button
                    className={styles.deleteBtn}
                    onClick={(e) => { e.stopPropagation(); handleDelete(record.id); }}
                    title="删除记录"
                  >
                    🗑
                  </button>
                </div>
              </div>

              {/* 展开详情 */}
              {expandedId === record.id && (
                <motion.div
                  className={styles.detail}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                >
                  {record.results.map(name => (
                    <div key={name.id} className={styles.detailItem}>
                      <div className={styles.detailTop}>
                        <h4 className={styles.detailName}>{name.fullName}</h4>
                        <span className={styles.detailPinyin}>{name.pinyin}</span>
                        <button
                          className={styles.favBtn}
                          onClick={() => handleFavorite(record, name.id)}
                          title="收藏此名"
                        >
                          {favoriteStorage.isFavorited(name.fullName) ? '★' : '☆'} 收藏
                        </button>
                      </div>
                      <p className={styles.detailMeaning}>{name.meaning}</p>
                      <div className={styles.detailMeta}>
                        <span>📜 {name.poemSource}</span>
                        <span>☯ {name.wuxingAnalysis}</span>
                        <span>🖊 {name.totalStrokes}画</span>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default History;
