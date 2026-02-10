import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gradientPresets } from '@color-art/data/gradientPresets';
import { db } from '@color-art/services/database';
import type { Gradient } from '@color-art/types/index';
import styles from './Gradients.module.css';

const Gradients = () => {
  const [selectedGradient, setSelectedGradient] = useState<Gradient | null>(null);
  const [alpha, setAlpha] = useState(1);
  const [isFavorited, setIsFavorited] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleGradientClick = (gradient: Gradient) => {
    setSelectedGradient(gradient);
    setAlpha(1);
    checkIfFavorited(gradient.id);
  };

  const checkIfFavorited = async (gradientId: string) => {
    const favorites = await db.favorites.where('type').equals('gradient').toArray();
    const found = favorites.some((fav) => (fav.data as Gradient).id === gradientId);
    setIsFavorited(found);
  };

  const generateGradientCSS = (gradient: Gradient, opacity: number): string => {
    const stops = gradient.stops
      .map((stop) => {
        const color = stop.color;
        const alpha = opacity < 1 ? opacity.toFixed(2) : '';
        const colorWithAlpha = alpha
          ? color.replace(')', `, ${alpha})`).replace('rgb', 'rgba').replace('hsl', 'hsla')
          : color;
        return `${colorWithAlpha} ${stop.position}%`;
      })
      .join(', ');

    if (gradient.type === 'radial') {
      return `radial-gradient(circle, ${stops})`;
    }
    return `linear-gradient(${gradient.direction}, ${stops})`;
  };

  const handleCopy = async () => {
    if (!selectedGradient) return;

    const cssCode = generateGradientCSS(selectedGradient, alpha);

    try {
      await navigator.clipboard.writeText(cssCode);

      // 保存到历史记录
      await db.history.add({
        id: `${Date.now()}-${Math.random()}`,
        type: 'gradient',
        action: 'extract',
        data: selectedGradient,
        timestamp: Date.now(),
      });

      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleFavorite = async () => {
    if (!selectedGradient) return;

    try {
      if (isFavorited) {
        const favorites = await db.favorites.where('type').equals('gradient').toArray();
        const favorite = favorites.find((fav) => (fav.data as Gradient).id === selectedGradient.id);
        if (favorite) {
          await db.favorites.delete(favorite.id);
          setIsFavorited(false);
        }
      } else {
        await db.favorites.add({
          id: `fav-${Date.now()}-${Math.random()}`,
          type: 'gradient',
          data: selectedGradient,
          createdAt: Date.now(),
        });
        setIsFavorited(true);
      }
    } catch (err) {
      console.error('Failed to toggle favorite:', err);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <div className={styles.gradients}>
      <div className={styles.header}>
        <motion.h1
          className={styles.title}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 100 }}
        >
          🌈 精选渐变色
        </motion.h1>
        <motion.p
          className={styles.subtitle}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          探索 15 组精心设计的渐变色，支持线性和径向渐变
        </motion.p>
      </div>

      <motion.div
        className={styles.gradientGrid}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {gradientPresets.map((gradient) => (
          <motion.div
            key={gradient.id}
            className={styles.gradientCard}
            variants={itemVariants}
            onClick={() => handleGradientClick(gradient)}
          >
            <div
              className={styles.gradientPreview}
              style={{
                background: generateGradientCSS(gradient, 1),
              }}
            />
            <div className={styles.gradientInfo}>
              <h3 className={styles.gradientName}>{gradient.name}</h3>
              <p className={styles.gradientStyle}>{gradient.styleName}</p>
              <p className={styles.gradientDescription}>{gradient.description}</p>
              <span className={styles.gradientType}>
                {gradient.type === 'linear' ? '线性渐变' : '径向渐变'}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* 提取面板 Modal */}
      <AnimatePresence>
        {selectedGradient && (
          <motion.div
            className={styles.modal}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedGradient(null)}
          >
            <motion.div
              className={styles.modalContent}
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.modalHeader}>
                <h3 className={styles.modalTitle}>{selectedGradient.name}</h3>
                <button className={styles.closeButton} onClick={() => setSelectedGradient(null)}>
                  ✕
                </button>
              </div>

              <div
                className={styles.modalPreview}
                style={{
                  background: generateGradientCSS(selectedGradient, alpha),
                }}
              />

              <div className={styles.controls}>
                <div className={styles.controlGroup}>
                  <label className={styles.label}>渐变类型</label>
                  <input
                    type="text"
                    className={styles.select}
                    value={selectedGradient.type === 'linear' ? '线性渐变' : '径向渐变'}
                    readOnly
                  />
                </div>

                {selectedGradient.type === 'linear' && selectedGradient.direction && (
                  <div className={styles.controlGroup}>
                    <label className={styles.label}>渐变方向</label>
                    <input
                      type="text"
                      className={styles.select}
                      value={selectedGradient.direction}
                      readOnly
                    />
                  </div>
                )}

                <div className={styles.controlGroup}>
                  <div className={styles.sliderGroup}>
                    <label className={styles.label}>透明度</label>
                    <span className={styles.sliderValue}>{Math.round(alpha * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    className={styles.slider}
                    min="0"
                    max="1"
                    step="0.01"
                    value={alpha}
                    onChange={(e) => setAlpha(parseFloat(e.target.value))}
                  />
                </div>
              </div>

              <div className={styles.codeSection}>
                <label className={styles.codeLabel}>CSS 代码</label>
                <div className={styles.codeBlock}>
                  background: {generateGradientCSS(selectedGradient, alpha)};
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

export default Gradients;
