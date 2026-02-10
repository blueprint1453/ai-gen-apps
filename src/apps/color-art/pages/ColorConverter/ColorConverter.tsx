import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { convertColor, isValidColor, detectColorFormat } from '@color-art/utils/colorUtils';
import { db } from '@color-art/services/database';
import type { ColorFormat } from '@color-art/types/index';
import styles from './ColorConverter.module.css';

const ColorConverter = () => {
  const [inputColor, setInputColor] = useState('#FF6B9D');
  const [error, setError] = useState('');
  const [copiedFormat, setCopiedFormat] = useState<ColorFormat | null>(null);
  const [showToast, setShowToast] = useState(false);

  const conversion = convertColor(inputColor);

  useEffect(() => {
    if (inputColor) {
      const format = detectColorFormat(inputColor);
      if (!format) {
        setError('无效的颜色格式，请输入 HEX、RGB、RGBA、HSL 或 HSLA 格式');
      } else {
        setError('');
      }
    }
  }, [inputColor]);

  const handleCopy = async (format: ColorFormat, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedFormat(format);
      setShowToast(true);

      // 保存到历史记录
      if (conversion) {
        await db.history.add({
          id: `${Date.now()}-${Math.random()}`,
          type: 'color',
          action: 'convert',
          data: {
            id: Date.now().toString(),
            name: 'Converted Color',
            hex: conversion.hex,
            rgb: { r: 0, g: 0, b: 0 },
            hsl: { h: 0, s: 0, l: 0 },
          },
          format,
          timestamp: Date.now(),
        });
      }

      setTimeout(() => {
        setCopiedFormat(null);
        setShowToast(false);
      }, 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleColorPickerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputColor(e.target.value);
  };

  return (
    <motion.div
      className={styles.converter}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className={styles.title}>🎨 颜色格式转换器</h1>
      <p className={styles.subtitle}>
        支持 HEX、RGB、RGBA、HSL、HSLA 等多种格式互转
      </p>

      <div className={styles.card}>
        {/* 输入区域 */}
        <div className={styles.inputSection}>
          <label className={styles.label}>输入颜色</label>
          <div className={styles.inputGroup}>
            <input
              type="text"
              className={`${styles.input} ${error ? styles.error : ''}`}
              value={inputColor}
              onChange={(e) => setInputColor(e.target.value)}
              placeholder="例如: #FF6B9D, rgb(255, 107, 157), hsl(340, 100%, 71%)"
            />
            <input
              type="color"
              className={styles.colorPicker}
              value={conversion?.hex || '#FF6B9D'}
              onChange={handleColorPickerChange}
            />
          </div>
          {error && (
            <motion.div
              className={styles.errorMessage}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span>⚠️</span>
              <span>{error}</span>
            </motion.div>
          )}
        </div>

        {/* 预览区域 */}
        {conversion && !error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className={styles.previewSection}>
              <div
                className={styles.previewBox}
                style={{ backgroundColor: conversion.hex }}
              >
                <div className={styles.previewLabel}>纯色预览</div>
              </div>
              <div
                className={styles.previewBox}
                style={{
                  background: `linear-gradient(135deg, ${conversion.hex}, ${conversion.hex}dd)`,
                }}
              >
                <div className={styles.previewLabel}>渐变预览</div>
              </div>
            </div>

            {/* 结果区域 */}
            <div className={styles.resultsSection}>
              <motion.div
                className={styles.resultItem}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <span className={styles.resultLabel}>HEX</span>
                <span className={styles.resultValue}>{conversion.hex}</span>
                <button
                  className={`${styles.copyButton} ${copiedFormat === 'HEX' ? styles.copied : ''}`}
                  onClick={() => handleCopy('HEX', conversion.hex)}
                >
                  {copiedFormat === 'HEX' ? '✓ 已复制' : '📋 复制'}
                </button>
              </motion.div>

              <motion.div
                className={styles.resultItem}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <span className={styles.resultLabel}>RGB</span>
                <span className={styles.resultValue}>{conversion.rgb}</span>
                <button
                  className={`${styles.copyButton} ${copiedFormat === 'RGB' ? styles.copied : ''}`}
                  onClick={() => handleCopy('RGB', conversion.rgb)}
                >
                  {copiedFormat === 'RGB' ? '✓ 已复制' : '📋 复制'}
                </button>
              </motion.div>

              <motion.div
                className={styles.resultItem}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <span className={styles.resultLabel}>RGBA</span>
                <span className={styles.resultValue}>{conversion.rgba}</span>
                <button
                  className={`${styles.copyButton} ${copiedFormat === 'RGBA' ? styles.copied : ''}`}
                  onClick={() => handleCopy('RGBA', conversion.rgba)}
                >
                  {copiedFormat === 'RGBA' ? '✓ 已复制' : '📋 复制'}
                </button>
              </motion.div>

              <motion.div
                className={styles.resultItem}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <span className={styles.resultLabel}>HSL</span>
                <span className={styles.resultValue}>{conversion.hsl}</span>
                <button
                  className={`${styles.copyButton} ${copiedFormat === 'HSL' ? styles.copied : ''}`}
                  onClick={() => handleCopy('HSL', conversion.hsl)}
                >
                  {copiedFormat === 'HSL' ? '✓ 已复制' : '📋 复制'}
                </button>
              </motion.div>

              <motion.div
                className={styles.resultItem}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <span className={styles.resultLabel}>HSLA</span>
                <span className={styles.resultValue}>{conversion.hsla}</span>
                <button
                  className={`${styles.copyButton} ${copiedFormat === 'HSLA' ? styles.copied : ''}`}
                  onClick={() => handleCopy('HSLA', conversion.hsla)}
                >
                  {copiedFormat === 'HSLA' ? '✓ 已复制' : '📋 复制'}
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </div>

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
    </motion.div>
  );
};

export default ColorConverter;
