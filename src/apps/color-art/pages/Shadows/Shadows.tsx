import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { shadowPresets } from '@color-art/data/shadowPresets';
import { db } from '@color-art/services/database';
import type { Shadow } from '@color-art/types/index';
import styles from './Shadows.module.css';

const Shadows = () => {
  const [selectedShadow, setSelectedShadow] = useState<Shadow | null>(null);
  const [customShadow, setCustomShadow] = useState<Shadow | null>(null);
  const [isFavorited, setIsFavorited] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleShadowClick = (shadow: Shadow) => {
    setSelectedShadow(shadow);
    setCustomShadow({ ...shadow });
    checkIfFavorited(shadow.id);
  };

  const checkIfFavorited = async (shadowId: string) => {
    const favorites = await db.favorites.where('type').equals('shadow').toArray();
    const found = favorites.some((fav) => (fav.data as Shadow).id === shadowId);
    setIsFavorited(found);
  };

  const generateShadowCSS = (shadow: Shadow): string => {
    const inset = shadow.inset ? 'inset ' : '';
    return `${inset}${shadow.offsetX}px ${shadow.offsetY}px ${shadow.blur}px ${shadow.spread}px ${shadow.color}`;
  };

  const handleCopy = async () => {
    if (!customShadow) return;

    const cssCode = `box-shadow: ${generateShadowCSS(customShadow)};`;

    try {
      await navigator.clipboard.writeText(cssCode);

      // 保存到历史记录
      await db.history.add({
        id: `${Date.now()}-${Math.random()}`,
        type: 'shadow',
        action: 'extract',
        data: customShadow,
        timestamp: Date.now(),
      });

      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleFavorite = async () => {
    if (!selectedShadow) return;

    try {
      if (isFavorited) {
        const favorites = await db.favorites.where('type').equals('shadow').toArray();
        const favorite = favorites.find((fav) => (fav.data as Shadow).id === selectedShadow.id);
        if (favorite) {
          await db.favorites.delete(favorite.id);
          setIsFavorited(false);
        }
      } else {
        await db.favorites.add({
          id: `fav-${Date.now()}-${Math.random()}`,
          type: 'shadow',
          data: selectedShadow,
          createdAt: Date.now(),
        });
        setIsFavorited(true);
      }
    } catch (err) {
      console.error('Failed to toggle favorite:', err);
    }
  };

  const updateShadowProperty = (property: keyof Shadow, value: number | string) => {
    if (!customShadow) return;
    setCustomShadow({
      ...customShadow,
      [property]: value,
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  };

  return (
    <div className={styles.shadows}>
      <div className={styles.header}>
        <motion.h1
          className={styles.title}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 100 }}
        >
          ✨ 精选阴影效果
        </motion.h1>
        <motion.p
          className={styles.subtitle}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          探索 12 组专业的阴影效果，适用于各种设计场景
        </motion.p>
      </div>

      <motion.div
        className={styles.shadowGrid}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {shadowPresets.map((shadow) => (
          <motion.div
            key={shadow.id}
            className={styles.shadowCard}
            variants={itemVariants}
            onClick={() => handleShadowClick(shadow)}
          >
            <div className={styles.shadowPreview}>
              <div
                className={styles.shadowBox}
                style={{
                  boxShadow: generateShadowCSS(shadow),
                }}
              />
            </div>
            <div className={styles.shadowInfo}>
              <h3 className={styles.shadowName}>{shadow.name}</h3>
              <p className={styles.shadowStyle}>{shadow.styleName}</p>
              <p className={styles.shadowDescription}>{shadow.description}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* 提取面板 Modal */}
      <AnimatePresence>
        {selectedShadow && customShadow && (
          <motion.div
            className={styles.modal}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedShadow(null)}
          >
            <motion.div
              className={styles.modalContent}
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.modalHeader}>
                <h3 className={styles.modalTitle}>{selectedShadow.name}</h3>
                <button className={styles.closeButton} onClick={() => setSelectedShadow(null)}>
                  ✕
                </button>
              </div>

              <div className={styles.modalPreview}>
                <div
                  className={styles.modalShadowBox}
                  style={{
                    boxShadow: generateShadowCSS(customShadow),
                  }}
                />
              </div>

              <div className={styles.controls}>
                <div className={styles.controlGroup}>
                  <label className={styles.label}>阴影颜色</label>
                  <input
                    type="text"
                    className={styles.colorInput}
                    value={customShadow.color}
                    onChange={(e) => updateShadowProperty('color', e.target.value)}
                  />
                </div>

                <div className={styles.controlGroup}>
                  <div className={styles.sliderGroup}>
                    <label className={styles.label}>水平偏移</label>
                    <span className={styles.sliderValue}>{customShadow.offsetX}px</span>
                  </div>
                  <input
                    type="range"
                    className={styles.slider}
                    min="-50"
                    max="50"
                    value={customShadow.offsetX}
                    onChange={(e) => updateShadowProperty('offsetX', parseInt(e.target.value))}
                  />
                </div>

                <div className={styles.controlGroup}>
                  <div className={styles.sliderGroup}>
                    <label className={styles.label}>垂直偏移</label>
                    <span className={styles.sliderValue}>{customShadow.offsetY}px</span>
                  </div>
                  <input
                    type="range"
                    className={styles.slider}
                    min="-50"
                    max="50"
                    value={customShadow.offsetY}
                    onChange={(e) => updateShadowProperty('offsetY', parseInt(e.target.value))}
                  />
                </div>

                <div className={styles.controlGroup}>
                  <div className={styles.sliderGroup}>
                    <label className={styles.label}>模糊半径</label>
                    <span className={styles.sliderValue}>{customShadow.blur}px</span>
                  </div>
                  <input
                    type="range"
                    className={styles.slider}
                    min="0"
                    max="100"
                    value={customShadow.blur}
                    onChange={(e) => updateShadowProperty('blur', parseInt(e.target.value))}
                  />
                </div>

                <div className={styles.controlGroup}>
                  <div className={styles.sliderGroup}>
                    <label className={styles.label}>扩展半径</label>
                    <span className={styles.sliderValue}>{customShadow.spread}px</span>
                  </div>
                  <input
                    type="range"
                    className={styles.slider}
                    min="-50"
                    max="50"
                    value={customShadow.spread}
                    onChange={(e) => updateShadowProperty('spread', parseInt(e.target.value))}
                  />
                </div>
              </div>

              <div className={styles.codeSection}>
                <label className={styles.codeLabel}>CSS 代码</label>
                <div className={styles.codeBlock}>
                  box-shadow: {generateShadowCSS(customShadow)};
                </div>
              </div>

              <div className={styles.actions}>
                <button className={`${styles.actionButton} ${styles.copyButton}`} onClick={handleCopy}>
                  <span>📋</span>
                  <span>复制代码</span>
                </button>
                <button
                  className={`${styles.actionButton} ${styles.favoriteButton} ${isFavorited ? styles.favorited : ''}`}
                  onClick={handleFavorite}
                >
                  <span>{isFavorited ? '❤️' : '🤍'}</span>
                  <span>{isFavorited ? '已收藏' : '收藏'}</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 成功提示 Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            className={styles.toast}
            initial={{ opacity: 0, y: 50, scale: 0.3 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
          >
            <span>✓</span>
            <span>已复制到剪贴板</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Shadows;
