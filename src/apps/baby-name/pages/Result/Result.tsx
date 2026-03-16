import { useState, useEffect, useCallback, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { NamingForm, NamingRecord, NameResult, FavoriteItem } from '../../types';
import { generateNames } from '../../services/deepseek';
import { favoriteStorage } from '../../services/storage';
import styles from './Result.module.css';

const Result = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const form = (location.state as { form: NamingForm })?.form;

  const [record, setRecord] = useState<NamingRecord | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  // 记录所有已生成过的名字，用于排除重复
  const generatedNamesRef = useRef<string[]>([]);

  // 刷新收藏状态
  const refreshFavorites = () => {
    const favs = favoriteStorage.getAll();
    setFavorites(new Set(favs.map(f => f.name.fullName)));
  };

  const fetchNames = useCallback(async () => {
    if (!form) return;
    setLoading(true);
    setError('');
    try {
      const result = await generateNames(form, generatedNamesRef.current);
      // 将新生成的名字加入排除列表
      const newNames = result.results.map(r => r.fullName);
      generatedNamesRef.current = [...generatedNamesRef.current, ...newNames];
      setRecord(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : '生成失败，请重试');
    } finally {
      setLoading(false);
    }
  }, [form]);

  useEffect(() => {
    if (!form) {
      navigate('/baby-name');
      return;
    }
    refreshFavorites();
    fetchNames();
  }, []);  // eslint-disable-line react-hooks/exhaustive-deps

  const toggleFavorite = (name: NameResult) => {
    if (favorites.has(name.fullName)) {
      const allFavs = favoriteStorage.getAll();
      const fav = allFavs.find(f => f.name.fullName === name.fullName);
      if (fav) favoriteStorage.remove(fav.id);
    } else {
      const item: FavoriteItem = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
        name,
        form: form!,
        createdAt: Date.now(),
        note: '',
      };
      favoriteStorage.add(item);
    }
    refreshFavorites();
  };

  // 名字卡片导出（简单截图方案）
  const downloadCard = async (name: NameResult) => {
    const el = cardRefs.current.get(name.id);
    if (!el) return;
    try {
      const { default: html2canvas } = await import('html2canvas');
      const canvas = await html2canvas(el, {
        backgroundColor: '#FFFAF0',
        scale: 2,
      });
      const link = document.createElement('a');
      link.download = `${name.fullName}-起名卡片.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch {
      alert('卡片生成失败，请确认已安装 html2canvas');
    }
  };

  if (loading) {
    return (
      <div className={styles.loadingWrap}>
        <motion.div
          className={styles.loadingInner}
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        >
          <span className={styles.loadingIcon}>☯</span>
        </motion.div>
        <p className={styles.loadingText}>大师正在为宝宝精心起名中...</p>
        <p className={styles.loadingHint}>结合八字五行与诗词典故，请稍候片刻</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.errorWrap}>
        <div className={styles.errorIcon}>⚠</div>
        <h2 className={styles.errorTitle}>起名遇到了问题</h2>
        <p className={styles.errorMsg}>{error}</p>
        <div className={styles.errorActions}>
          <button className={styles.retryBtn} onClick={fetchNames}>重新生成</button>
          <button className={styles.backBtn} onClick={() => navigate('/baby-name')}>返回修改</button>
        </div>
      </div>
    );
  }

  if (!record) return null;

  return (
    <motion.div
      className={styles.result}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* 八字分析概要 */}
      {record.results[0]?.baziAnalysis && (
        <div className={styles.baziCard}>
          <div className={styles.baziHeader}>
            <span className={styles.baziIcon}>☯</span>
            <h3>八字五行分析</h3>
          </div>
          <p className={styles.baziText}>{record.results[0].baziAnalysis}</p>
        </div>
      )}

      {/* 名字卡片列表 */}
      <div className={styles.nameList}>
        <AnimatePresence>
          {record.results.map((name, index) => (
            <motion.div
              key={name.id}
              className={styles.nameCard}
              ref={(el) => { if (el) cardRefs.current.set(name.id, el); }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {/* 名字头部 */}
              <div className={styles.cardHeader}>
                <div className={styles.nameDisplay}>
                  <h2 className={styles.fullName}>{name.fullName}</h2>
                  <span className={styles.pinyin}>{name.pinyin}</span>
                </div>
                <div className={styles.cardActions}>
                  <button
                    className={`${styles.favBtn} ${favorites.has(name.fullName) ? styles.favActive : ''}`}
                    onClick={() => toggleFavorite(name)}
                    title={favorites.has(name.fullName) ? '取消收藏' : '收藏'}
                  >
                    {favorites.has(name.fullName) ? '★' : '☆'}
                  </button>
                  <button
                    className={styles.cardBtn}
                    onClick={() => downloadCard(name)}
                    title="下载名字卡片"
                  >
                    🎴
                  </button>
                </div>
              </div>

              {/* 寓意 */}
              <div className={styles.section}>
                <h4 className={styles.sectionTitle}>📖 寓意解读</h4>
                <p className={styles.sectionText}>{name.meaning}</p>
              </div>

              {/* 诗词出处 */}
              <div className={styles.section}>
                <h4 className={styles.sectionTitle}>📜 诗词出处</h4>
                <div className={styles.poemWrap}>
                  <p className={styles.poemLine}>「{name.poemLine}」</p>
                  <p className={styles.poemSource}>—— {name.poemSource}</p>
                </div>
              </div>

              {/* 五行分析 */}
              <div className={styles.section}>
                <h4 className={styles.sectionTitle}>☯ 五行分析</h4>
                <p className={styles.sectionText}>{name.wuxingAnalysis}</p>
              </div>

              {/* 笔画 & 声调 */}
              <div className={styles.metaRow}>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>笔画</span>
                  <span className={styles.metaValue}>{name.strokesDetail} = {name.totalStrokes}画</span>
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>声调</span>
                  <span className={styles.metaValue}>{name.tonePattern}</span>
                </div>
              </div>
              <p className={styles.toneAnalysis}>{name.toneAnalysis}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* 底部操作 */}
      <div className={styles.bottomActions}>
        <motion.button
          className={styles.regenerateBtn}
          onClick={fetchNames}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          🔄 换一批
        </motion.button>
        <button
          className={styles.goBackBtn}
          onClick={() => navigate('/baby-name')}
        >
          ← 重新起名
        </button>
      </div>
    </motion.div>
  );
};

export default Result;
