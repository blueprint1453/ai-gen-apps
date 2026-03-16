import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FavoriteItem } from '../../types';
import { favoriteStorage } from '../../services/storage';
import styles from './Favorites.module.css';

const Favorites = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState<FavoriteItem[]>([]);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [editingNote, setEditingNote] = useState<string | null>(null);
  const [noteText, setNoteText] = useState('');

  useEffect(() => {
    setItems(favoriteStorage.getAll());
  }, []);

  const handleRemove = (id: string) => {
    favoriteStorage.remove(id);
    setItems(favoriteStorage.getAll());
    setSelected(prev => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const toggleSelect = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else if (next.size < 3) {
        next.add(id);
      }
      return next;
    });
  };

  const startEditNote = (item: FavoriteItem) => {
    setEditingNote(item.id);
    setNoteText(item.note);
  };

  const saveNote = (id: string) => {
    favoriteStorage.updateNote(id, noteText);
    setItems(favoriteStorage.getAll());
    setEditingNote(null);
  };

  const goCompare = () => {
    const compareItems = items.filter(i => selected.has(i.id));
    navigate('/baby-name/compare', { state: { items: compareItems } });
  };

  if (items.length === 0) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>⭐</div>
        <h2 className={styles.emptyTitle}>暂无收藏</h2>
        <p className={styles.emptyText}>起名后点击 ☆ 收藏心仪的名字</p>
        <button className={styles.goHomeBtn} onClick={() => navigate('/baby-name')}>
          去起名
        </button>
      </div>
    );
  }

  return (
    <motion.div
      className={styles.favorites}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className={styles.header}>
        <h1 className={styles.title}>我的收藏</h1>
        <div className={styles.headerActions}>
          {selected.size >= 2 && (
            <button className={styles.compareBtn} onClick={goCompare}>
              对比已选 ({selected.size})
            </button>
          )}
          <span className={styles.count}>共 {items.length} 个名字</span>
        </div>
      </div>

      <div className={styles.hint}>
        💡 勾选 2-3 个名字可进行对比分析
      </div>

      <div className={styles.list}>
        <AnimatePresence>
          {items.map((item) => (
            <motion.div
              key={item.id}
              className={`${styles.card} ${selected.has(item.id) ? styles.cardSelected : ''}`}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <div className={styles.cardTop}>
                <label className={styles.checkbox}>
                  <input
                    type="checkbox"
                    checked={selected.has(item.id)}
                    onChange={() => toggleSelect(item.id)}
                    disabled={!selected.has(item.id) && selected.size >= 3}
                  />
                  <span className={styles.checkmark}></span>
                </label>
                <div className={styles.cardInfo}>
                  <h3 className={styles.cardName}>{item.name.fullName}</h3>
                  <span className={styles.cardPinyin}>{item.name.pinyin}</span>
                </div>
                <button
                  className={styles.removeBtn}
                  onClick={() => handleRemove(item.id)}
                  title="取消收藏"
                >
                  ✕
                </button>
              </div>

              <p className={styles.cardMeaning}>{item.name.meaning}</p>

              <div className={styles.cardMeta}>
                <span>📜 {item.name.poemSource}</span>
                <span>🖊 {item.name.totalStrokes}画</span>
                <span>🎵 {item.name.tonePattern}</span>
              </div>

              {/* 备注 */}
              <div className={styles.noteSection}>
                {editingNote === item.id ? (
                  <div className={styles.noteEdit}>
                    <input
                      type="text"
                      className={styles.noteInput}
                      value={noteText}
                      onChange={e => setNoteText(e.target.value)}
                      placeholder="添加备注..."
                      autoFocus
                      onKeyDown={e => e.key === 'Enter' && saveNote(item.id)}
                    />
                    <button className={styles.noteSave} onClick={() => saveNote(item.id)}>保存</button>
                  </div>
                ) : (
                  <button className={styles.noteBtn} onClick={() => startEditNote(item)}>
                    {item.note ? `📝 ${item.note}` : '+ 添加备注'}
                  </button>
                )}
              </div>

              <div className={styles.cardTime}>
                收藏于 {new Date(item.createdAt).toLocaleDateString('zh-CN')}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Favorites;
