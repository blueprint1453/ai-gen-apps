import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { exportData, importData, getDataStats } from '@color-art/utils/dataManager';
import styles from './Home.module.css';

const Home = () => {
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [stats, setStats] = useState({ favorites: 0, history: 0, total: 0 });

  const loadStats = async () => {
    const dataStats = await getDataStats();
    setStats(dataStats);
  };

  useState(() => {
    loadStats();
  });

  const showToastMessage = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleExport = async () => {
    try {
      await exportData();
      showToastMessage('数据导出成功！');
    } catch (error) {
      showToastMessage('导出失败，请重试');
    }
  };

  const handleImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const result = await importData(file);
    showToastMessage(result.message);
    
    if (result.success) {
      await loadStats();
    }
    
    event.target.value = '';
  };

  const triggerFileInput = () => {
    document.getElementById('import-file-input')?.click();
  };
  const features = [
    {
      icon: '🎨',
      title: '颜色格式转换',
      description: '轻松转换 HEX、RGB、RGBA、HSL、HSLA 等多种颜色格式',
      link: '/color-art/converter',
    },
    {
      icon: '🌈',
      title: '精选颜色库',
      description: '探索精心策划的颜色组合，每种颜色都有独特的风格和描述',
      link: '/color-art/colors',
    },
    {
      icon: '✨',
      title: '渐变色生成',
      description: '创建和提取美丽的渐变效果，支持线性和径向渐变',
      link: '/color-art/gradients',
    },
    {
      icon: '💫',
      title: '阴影效果',
      description: '浏览和自定义各种阴影效果，为你的设计增添深度',
      link: '/color-art/shadows',
    },
    {
      icon: '⭐',
      title: '收藏管理',
      description: '保存你喜欢的颜色、渐变和阴影，随时快速访问',
      link: '/color-art/favorites',
    },
    {
      icon: '📜',
      title: '历史记录',
      description: '查看你的提取历史，轻松找回之前使用过的颜色',
      link: '/color-art/history',
    },
  ];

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
    <div className={styles.home}>
      <div className={styles.hero}>
        <motion.h1
          className={styles.title}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 100 }}
        >
          🎨 Color Art 颜色艺术工坊
        </motion.h1>
        <motion.p
          className={styles.subtitle}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          为程序员、UI设计师和产品经理打造的有趣颜色工具
        </motion.p>

        <motion.div
          className={styles.cta}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Link to="/color-art/converter" className={`${styles.ctaButton} ${styles.ctaButtonPrimary}`}>
            开始使用
          </Link>
          <Link to="/color-art/colors" className={`${styles.ctaButton} ${styles.ctaButtonSecondary}`}>
            浏览颜色库
          </Link>
        </motion.div>
      </div>

      <motion.div
        className={styles.features}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {features.map((feature, index) => (
          <motion.div key={index} variants={itemVariants}>
            <Link to={feature.link} className={styles.featureCard}>
              <div className={styles.featureIcon}>{feature.icon}</div>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureDescription}>{feature.description}</p>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        className={styles.dataManagement}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <h2 className={styles.dataTitle}>📦 数据管理</h2>
        <p className={styles.dataDescription}>
          导出你的收藏和历史记录，或从备份文件中恢复数据
        </p>
        
        <div className={styles.dataStats}>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>{stats.favorites}</span>
            <span className={styles.statLabel}>收藏</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>{stats.history}</span>
            <span className={styles.statLabel}>历史</span>
          </div>
        </div>

        <div className={styles.dataActions}>
          <button className={styles.dataButton} onClick={handleExport}>
            <span>📤</span>
            <span>导出数据</span>
          </button>
          <button className={styles.dataButton} onClick={triggerFileInput}>
            <span>📥</span>
            <span>导入数据</span>
          </button>
          <input
            id="import-file-input"
            type="file"
            accept=".json"
            style={{ display: 'none' }}
            onChange={handleImport}
          />
        </div>
      </motion.div>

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

export default Home;
