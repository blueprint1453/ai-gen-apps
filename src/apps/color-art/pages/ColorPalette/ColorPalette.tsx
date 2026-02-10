import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { colorPalettes } from '@color-art/data/colorPalettes';
import { formatColor } from '@color-art/utils/colorUtils';
import { db } from '@color-art/services/database';
import type { Color, ColorFormat } from '@color-art/types/index';
import styles from './ColorPalette.module.css';

const ColorPalette = () => {
  const [selectedColor, setSelectedColor] = useState<Color | null>(null);
  const [hoveredColor, setHoveredColor] = useState<string | null>(null);
  const [selectedFormat, setSelectedFormat] = useState<ColorFormat>('HEX');
  const [alpha, setAlpha] = useState(1);
  const [isFavorited, setIsFavorited] = useState(false);

  const handleColorClick = (color: Color) => {
    setSelectedColor(color);
    setAlpha(1);
    checkIfFavorited(color.id);
  };

  const checkIfFavorited = async (colorId: string) => {
    const favorites = await db.favorites.where('type').equals('color').toArray();
    const found = favorites.some((fav) => (fav.data as Color).id === colorId);
    setIsFavorited(found);
  };

  const handleCopy = async () => {
    if (!selectedColor) return;

    const { r, g, b } = selectedColor.rgb;
    const formattedColor = formatColor(r, g, b, selectedFormat, alpha);

    try {
      await navigator.clipboard.writeText(formattedColor);

      // 保存到历史记录
      await db.history.add({
        id: `${Date.now()}-${Math.random()}`,
        type: 'color',
        action: 'extract',
        data: selectedColor,
        format: selectedFormat,
        timestamp: Date.now(),
      });

      alert('已复制到剪贴板！');
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleFavorite = async () => {
    if (!selectedColor) return;

    try {
      if (isFavorited) {
        // 取消收藏
        const favorites = await db.favorites.where('type').equals('color').toArray();
        const favorite = favorites.find((fav) => (fav.data as Color).id === selectedColor.id);
        if (favorite) {
          await db.favorites.delete(favorite.id);
          setIsFavorited(false);
        }
      } else {
        // 添加收藏
        await db.favorites.add({
          id: `fav-${Date.now()}-${Math.random()}`,
          type: 'color',
          data: selectedColor,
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
    <div className={styles.colorPalette}>
      <div className={styles.header}>
        <motion.h1
          className={styles.title}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 100 }}
        >
          🌈 精选颜色库
        </motion.h1>
        <motion.p
          className={styles.subtitle}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          探索精心策划的颜色组合，每种颜色都有独特的风格和描述
        </motion.p>
      </div>

      <motion.div
        className={styles.palettes}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {colorPalettes.map((palette) => (
          <motion.div key={palette.id} className={styles.paletteCard} variants={itemVariants}>
            <div className={styles.paletteHeader}>
              <h2 className={styles.paletteName}>{palette.name}</h2>
              <p className={styles.paletteStyle}>{palette.styleName}</p>
              <p className={styles.paletteDescription}>{palette.description}</p>
            </div>

            <div className={styles.colors}>
              {palette.colors.map((color) => (
                <div
                  key={color.id}
                  className={styles.colorCard}
                  onClick={() => handleColorClick(color)}
                  onMouseEnter={() => setHoveredColor(color.id)}
                  onMouseLeave={() => setHoveredColor(null)}
                >
                  <div
                    className={styles.colorPreview}
                    style={{ backgroundColor: color.hex }}
                  />
                  <div className={styles.colorInfo}>
                    <div className={styles.colorName}>{color.name}</div>
                    <div className={styles.colorHex}>{color.hex}</div>
                    <button className={styles.extractButton}>提取颜色</button>
                  </div>

                  <AnimatePresence>
                    {hoveredColor === color.id && (
                      <motion.div
                        className={styles.colorTooltip}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                      >
                        {color.description}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* 提取面板 Modal */}
      <AnimatePresence>
        {selectedColor && (
          <motion.div
            className={styles.modal}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedColor(null)}
          >
            <motion.div
              className={styles.modalContent}
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.modalHeader}>
                <h3 className={styles.modalTitle}>{selectedColor.name}</h3>
                <button className={styles.closeButton} onClick={() => setSelectedColor(null)}>
                  ✕
                </button>
              </div>

              <div
                className={styles.modalPreview}
                style={{
                  backgroundColor: selectedColor.hex,
                  opacity: alpha,
                }}
              />

              <div className={styles.formatSelector}>
                <label className={styles.formatLabel}>选择格式</label>
                <select
                  className={styles.formatSelect}
                  value={selectedFormat}
                  onChange={(e) => setSelectedFormat(e.target.value as ColorFormat)}
                >
                  <option value="HEX">HEX</option>
                  <option value="RGB">RGB</option>
                  <option value="RGBA">RGBA</option>
                  <option value="HSL">HSL</option>
                  <option value="HSLA">HSLA</option>
                </select>
              </div>

              <div className={styles.alphaSlider}>
                <div className={styles.alphaLabel}>
                  <span>透明度</span>
                  <span>{Math.round(alpha * 100)}%</span>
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

              <div className={styles.actions}>
                <button className={`${styles.actionButton} ${styles.copyActionButton}`} onClick={handleCopy}>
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
    </div>
  );
};

export default ColorPalette;
