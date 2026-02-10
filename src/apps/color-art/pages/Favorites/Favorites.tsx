import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { db } from '@color-art/services/database';
import type { Favorite, Color, Gradient, Shadow } from '@color-art/types/index';
import styles from './Favorites.module.css';

type FilterType = 'all' | 'color' | 'gradient' | 'shadow';

const Favorites = () => {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [filteredFavorites, setFilteredFavorites] = useState<Favorite[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    loadFavorites();
  }, []);

  useEffect(() => {
    filterFavorites();
  }, [favorites, filter, searchQuery]);

  const loadFavorites = async () => {
    const allFavorites = await db.favorites.toArray();
    setFavorites(allFavorites.sort((a, b) => b.createdAt - a.createdAt));
  };

  const filterFavorites = () => {
    let filtered = favorites;

    if (filter !== 'all') {
      filtered = filtered.filter((fav) => fav.type === filter);
    }

    if (searchQuery) {
      filtered = filtered.filter((fav) => {
        const data = fav.data as Color | Gradient | Shadow;
        return data.name.toLowerCase().includes(searchQuery.toLowerCase());
      });
    }

    setFilteredFavorites(filtered);
  };

  const handleDelete = async (id: string) => {
    await db.favorites.delete(id);
    await loadFavorites();
    showToastMessage('已删除收藏');
  };

  const handleCopy = async (favorite: Favorite) => {
    let text = '';
    
    if (favorite.type === 'color') {
      const color = favorite.data as Color;
      text = color.hex;
    } else if (favorite.type === 'gradient') {
      const gradient = favorite.data as Gradient;
      const stops = gradient.stops
        .map((stop) => `${stop.color} ${stop.position}%`)
        .join(', ');
      text = gradient.type === 'radial'
        ? `radial-gradient(circle, ${stops})`
        : `linear-gradient(${gradient.direction}, ${stops})`;
    } else if (favorite.type === 'shadow') {
      const shadow = favorite.data as Shadow;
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
    if (window.confirm('确定要清空所有收藏吗？此操作不可恢复。')) {
      await db.favorites.clear();
      await loadFavorites();
      showToastMessage('已清空所有收藏');
    }
  };

  const showToastMessage = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const getStats = () => {
    return {
      total: favorites.length,
      colors: favorites.filter((f) => f.type === 'color').length,
      gradients: favorites.filter((f) => f.type === 'gradient').length,
      shadows: favorites.filter((f) => f.type === 'shadow').length,
    };
  };

  const stats = getStats();

  const renderCard = (favorite: Favorite) => {
    const data = favorite.data as Color | Gradient | Shadow;

    return (
      <motion.div
        key={favorite.id}
        className={styles.card}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9 }}
      >
        <div className={styles.cardPreview}>
          {favorite.type === 'color' && (
            <div
              className={styles.colorPreview}
              style={{ background: (data as Color).hex }}
            />
          )}
          {favorite.type === 'gradient' && (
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
          {favorite.type === 'shadow' && (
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
          <h3 className={styles.cardTitle}>{data.name}</h3>
          <p className={styles.cardMeta}>
            {new Date(favorite.createdAt).toLocaleDateString('zh-CN')}
          </p>
          <div className={styles.cardActions}>
            <button
              className={`${styles.actionButton} ${styles.copyButton}`}
              onClick={() => handleCopy(favorite)}
            >
              <span>📋</span>
              <span>复制</span>
            </button>
            <button
              className={`${styles.actionButton} ${styles.deleteButton}`}
              onClick={() => handleDelete(favorite.id)}
            >
              <span>🗑️</span>
              <span>删除</span>
            </button>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className={styles.favorites}>
      <div className={styles.header}>
        <motion.h1
          className={styles.title}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 100 }}
        >
          ❤️ 我的收藏
        </motion.h1>
        <motion.p
          className={styles.subtitle}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          管理你收藏的颜色、渐变和阴影效果
        </motion.p>
      </div>

      {favorites.length > 0 && (
        <>
          <motion.div
            className={styles.stats}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{stats.total}</span>
              <span className={styles.statLabel}>总收藏</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{stats.colors}</span>
              <span className={styles.statLabel}>颜色</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{stats.gradients}</span>
              <span className={styles.statLabel}>渐变</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{stats.shadows}</span>
              <span className={styles.statLabel}>阴影</span>
            </div>
          </motion.div>

          <motion.div
            className={styles.controls}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className={styles.searchBox}>
              <span className={styles.searchIcon}>🔍</span>
              <input
                type="text"
                className={styles.searchInput}
                placeholder="搜索收藏..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className={styles.filterButtons}>
              <button
                className={`${styles.filterButton} ${filter === 'all' ? styles.active : ''}`}
                onClick={() => setFilter('all')}
              >
                全部
              </button>
              <button
                className={`${styles.filterButton} ${filter === 'color' ? styles.active : ''}`}
                onClick={() => setFilter('color')}
              >
                颜色
              </button>
              <button
                className={`${styles.filterButton} ${filter === 'gradient' ? styles.active : ''}`}
                onClick={() => setFilter('gradient')}
              >
                渐变
              </button>
              <button
                className={`${styles.filterButton} ${filter === 'shadow' ? styles.active : ''}`}
                onClick={() => setFilter('shadow')}
              >
                阴影
              </button>
            </div>
            <button className={styles.clearButton} onClick={handleClearAll}>
              清空全部
            </button>
          </motion.div>
        </>
      )}

      {filteredFavorites.length > 0 ? (
        <motion.div
          className={styles.grid}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <AnimatePresence>
            {filteredFavorites.map((favorite) => renderCard(favorite))}
          </AnimatePresence>
        </motion.div>
      ) : favorites.length > 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>🔍</div>
          <h2 className={styles.emptyTitle}>没有找到匹配的收藏</h2>
          <p className={styles.emptyText}>试试其他搜索词或筛选条件</p>
        </div>
      ) : (
        <motion.div
          className={styles.emptyState}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className={styles.emptyIcon}>❤️</div>
          <h2 className={styles.emptyTitle}>还没有收藏</h2>
          <p className={styles.emptyText}>
            在颜色库、渐变色或阴影效果页面中点击收藏按钮，将喜欢的内容保存到这里
          </p>
          <button className={styles.emptyButton} onClick={() => navigate('/colors')}>
            去探索颜色
          </button>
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

export default Favorites;