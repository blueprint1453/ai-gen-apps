import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FavoriteItem } from '../../types';
import styles from './Compare.module.css';

const Compare = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const items = (location.state as { items: FavoriteItem[] })?.items || [];

  if (items.length < 2) {
    return (
      <div className={styles.empty}>
        <p>请至少选择 2 个名字进行对比</p>
        <button className={styles.backBtn} onClick={() => navigate('/baby-name/favorites')}>
          返回收藏
        </button>
      </div>
    );
  }

  const dimensions = [
    { key: 'meaning', label: '寓意解读', icon: '📖' },
    { key: 'poemSource', label: '诗词出处', icon: '📜' },
    { key: 'poemLine', label: '出处原文', icon: '✒' },
    { key: 'wuxingAnalysis', label: '五行分析', icon: '☯' },
    { key: 'strokesDetail', label: '笔画详情', icon: '🖊' },
    { key: 'tonePattern', label: '声调组合', icon: '🎵' },
    { key: 'toneAnalysis', label: '声调分析', icon: '🔊' },
  ];

  return (
    <motion.div
      className={styles.compare}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className={styles.header}>
        <button className={styles.backLink} onClick={() => navigate('/baby-name/favorites')}>
          ← 返回收藏
        </button>
        <h1 className={styles.title}>名字对比</h1>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.dimCol}>维度</th>
              {items.map(item => (
                <th key={item.id} className={styles.nameCol}>
                  <span className={styles.thName}>{item.name.fullName}</span>
                  <span className={styles.thPinyin}>{item.name.pinyin}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dimensions.map(dim => (
              <tr key={dim.key}>
                <td className={styles.dimCell}>
                  <span className={styles.dimIcon}>{dim.icon}</span>
                  {dim.label}
                </td>
                {items.map(item => (
                  <td key={item.id} className={styles.valueCell}>
                    {String((item.name as unknown as Record<string, unknown>)[dim.key] ?? '')}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td className={styles.dimCell}>
                <span className={styles.dimIcon}>📊</span>
                总笔画
              </td>
              {items.map(item => (
                <td key={item.id} className={styles.valueCell}>
                  <span className={styles.strokeNum}>{item.name.totalStrokes}</span> 画
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default Compare;
