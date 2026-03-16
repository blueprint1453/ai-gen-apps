import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  NamingForm,
  Gender,
  NameLength,
  NameStyle,
  WuXing,
  ShiChen,
  ShiChenLabels,
  NameStyleLabels,
  WuXingLabels,
} from '../../types';
import { apiConfigStorage, formCacheStorage } from '../../services/storage';
import ApiSettings from '../../components/ApiSettings/ApiSettings';
import styles from './Home.module.css';

/** 获取初始表单数据：优先从缓存读取，日期默认今天 */
function getInitialForm(): NamingForm {
  const defaultForm: NamingForm = {
    surname: '',
    gender: 'male',
    birthDate: formCacheStorage.getDefaultBirthDate(),
    birthTime: 'unknown',
    nameLength: 'double',
    style: 'poetic',
    specifiedChar: '',
    avoidChars: '',
    wuxingPrefer: [],
    extraWish: '',
  };

  const cached = formCacheStorage.get();
  if (cached) {
    return {
      ...defaultForm,
      ...cached,
      // 日期：如果缓存中有则用缓存的，否则用今天
      birthDate: cached.birthDate || defaultForm.birthDate,
    };
  }
  return defaultForm;
}

const genderOptions: { value: Gender; label: string; icon: string }[] = [
  { value: 'male', label: '男宝宝', icon: '👦' },
  { value: 'female', label: '女宝宝', icon: '👧' },
  { value: 'neutral', label: '不限', icon: '👶' },
];

const nameLengthOptions: { value: NameLength; label: string; desc: string }[] = [
  { value: 'single', label: '单字名', desc: '姓 + 1字' },
  { value: 'double', label: '双字名', desc: '姓 + 2字' },
  { value: 'any', label: '不限', desc: '均可' },
];

const styleOptions: { value: NameStyle; icon: string }[] = [
  { value: 'poetic', icon: '📜' },
  { value: 'modern', icon: '✨' },
  { value: 'grand', icon: '🏔' },
  { value: 'literary', icon: '🌸' },
];

const wuxingOptions: { value: WuXing; color: string }[] = [
  { value: 'gold', color: 'var(--bn-wuxing-gold)' },
  { value: 'wood', color: 'var(--bn-wuxing-wood)' },
  { value: 'water', color: 'var(--bn-wuxing-water)' },
  { value: 'fire', color: 'var(--bn-wuxing-fire)' },
  { value: 'earth', color: 'var(--bn-wuxing-earth)' },
];

const Home = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState<NamingForm>(getInitialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showApiSettings, setShowApiSettings] = useState(false);
  /** 标记 API Key 配置完成后是否需要自动提交 */
  const [pendingSubmit, setPendingSubmit] = useState(false);

  /** 表单变更时自动缓存 */
  useEffect(() => {
    formCacheStorage.save(form);
  }, [form]);

  const updateForm = <K extends keyof NamingForm>(key: K, value: NamingForm[K]) => {
    setForm(prev => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const toggleWuxing = (wx: WuXing) => {
    setForm(prev => ({
      ...prev,
      wuxingPrefer: prev.wuxingPrefer.includes(wx)
        ? prev.wuxingPrefer.filter(w => w !== wx)
        : [...prev.wuxingPrefer, wx],
    }));
  };

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!form.surname.trim()) errs.surname = '请输入姓氏';
    if (!form.birthDate) errs.birthDate = '请选择出生日期';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    // 检查是否已配置 API Key
    if (!apiConfigStorage.hasApiKey()) {
      setPendingSubmit(true);
      setShowApiSettings(true);
      return;
    }

    navigate('/baby-name/result', { state: { form } });
  };

  /** API Key 配置完成后的回调 */
  const handleApiSettingsSave = () => {
    if (pendingSubmit) {
      setPendingSubmit(false);
      navigate('/baby-name/result', { state: { form } });
    }
  };

  /** 切换到聊天模式 */
  const handleSwitchToChat = () => {
    // 检查是否已配置 API Key
    if (!apiConfigStorage.hasApiKey()) {
      setPendingSubmit(false); // 这不是表单提交
      setShowApiSettings(true);
      return;
    }
    
    navigate('/baby-name/chat');
  };

  return (
    <motion.div
      className={styles.home}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* 标题 */}
      <div className={styles.heroSection}>
        <h1 className={styles.heroTitle}>宝宝起名</h1>
        <p className={styles.heroSub}>AI 智能起名 · 结合八字五行与诗词典故</p>
        <div className={styles.heroDivider}>
          <span></span>
          <span className={styles.heroDividerIcon}>✦</span>
          <span></span>
        </div>
      </div>

      {/* 表单 */}
      <div className={styles.formCard}>
        {/* 1. 姓氏 */}
        <div className={styles.formSection}>
          <label className={styles.sectionLabel}>
            <span className={styles.labelIcon}>姓</span>
            姓氏 <span className={styles.required}>*</span>
          </label>
          <input
            type="text"
            className={`${styles.textInput} ${errors.surname ? styles.inputError : ''}`}
            value={form.surname}
            onChange={e => updateForm('surname', e.target.value)}
            placeholder="请输入宝宝的姓氏"
            maxLength={4}
          />
          {errors.surname && <span className={styles.errorText}>{errors.surname}</span>}
        </div>

        {/* 2. 性别 */}
        <div className={styles.formSection}>
          <label className={styles.sectionLabel}>
            <span className={styles.labelIcon}>别</span>
            性别
          </label>
          <div className={styles.optionGroup}>
            {genderOptions.map(opt => (
              <button
                key={opt.value}
                className={`${styles.optionBtn} ${form.gender === opt.value ? styles.optionActive : ''}`}
                onClick={() => updateForm('gender', opt.value)}
              >
                <span className={styles.optionIcon}>{opt.icon}</span>
                <span>{opt.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 3 & 4. 出生日期 + 时辰 */}
        <div className={styles.formSection}>
          <label className={styles.sectionLabel}>
            <span className={styles.labelIcon}>辰</span>
            生辰 <span className={styles.required}>*</span>
          </label>
          <div className={styles.dateRow}>
            <div className={styles.dateField}>
              <input
                type="date"
                className={`${styles.textInput} ${errors.birthDate ? styles.inputError : ''}`}
                value={form.birthDate}
                onChange={e => updateForm('birthDate', e.target.value)}
              />
              {errors.birthDate && <span className={styles.errorText}>{errors.birthDate}</span>}
            </div>
            <select
              className={styles.textInput}
              value={form.birthTime}
              onChange={e => updateForm('birthTime', e.target.value as ShiChen)}
            >
              {(Object.entries(ShiChenLabels) as [ShiChen, string][]).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* 5. 期望字数 */}
        <div className={styles.formSection}>
          <label className={styles.sectionLabel}>
            <span className={styles.labelIcon}>字</span>
            期望字数
          </label>
          <div className={styles.optionGroup}>
            {nameLengthOptions.map(opt => (
              <button
                key={opt.value}
                className={`${styles.optionBtn} ${form.nameLength === opt.value ? styles.optionActive : ''}`}
                onClick={() => updateForm('nameLength', opt.value)}
              >
                <span className={styles.optionMain}>{opt.label}</span>
                <span className={styles.optionDesc}>{opt.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 6. 风格偏好 */}
        <div className={styles.formSection}>
          <label className={styles.sectionLabel}>
            <span className={styles.labelIcon}>风</span>
            风格偏好
          </label>
          <div className={styles.styleGroup}>
            {styleOptions.map(opt => (
              <button
                key={opt.value}
                className={`${styles.styleCard} ${form.style === opt.value ? styles.styleActive : ''}`}
                onClick={() => updateForm('style', opt.value)}
              >
                <span className={styles.styleIcon}>{opt.icon}</span>
                <span className={styles.styleName}>{NameStyleLabels[opt.value]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 7 & 8. 指定用字 + 避讳字 */}
        <div className={styles.formSection}>
          <label className={styles.sectionLabel}>
            <span className={styles.labelIcon}>字</span>
            用字偏好
          </label>
          <div className={styles.dateRow}>
            <div className={styles.dateField}>
              <span className={styles.inputLabel}>指定用字</span>
              <input
                type="text"
                className={styles.textInput}
                value={form.specifiedChar}
                onChange={e => updateForm('specifiedChar', e.target.value)}
                placeholder="辈分字或喜欢的字"
                maxLength={4}
              />
            </div>
            <div className={styles.dateField}>
              <span className={styles.inputLabel}>避讳字</span>
              <input
                type="text"
                className={styles.textInput}
                value={form.avoidChars}
                onChange={e => updateForm('avoidChars', e.target.value)}
                placeholder="不想用的字"
                maxLength={10}
              />
            </div>
          </div>
        </div>

        {/* 9. 五行喜用 */}
        <div className={styles.formSection}>
          <label className={styles.sectionLabel}>
            <span className={styles.labelIcon}>行</span>
            五行喜用
          </label>
          <div className={styles.wuxingGroup}>
            {wuxingOptions.map(opt => (
              <button
                key={opt.value}
                className={`${styles.wuxingBtn} ${form.wuxingPrefer.includes(opt.value) ? styles.wuxingActive : ''}`}
                style={{ '--wx-color': opt.color } as React.CSSProperties}
                onClick={() => toggleWuxing(opt.value)}
              >
                {WuXingLabels[opt.value]}
              </button>
            ))}
          </div>
        </div>

        {/* 10. 附加期望 */}
        <div className={styles.formSection}>
          <label className={styles.sectionLabel}>
            <span className={styles.labelIcon}>愿</span>
            附加期望
          </label>
          <textarea
            className={styles.textarea}
            value={form.extraWish}
            onChange={e => updateForm('extraWish', e.target.value)}
            placeholder="描述您对宝宝名字的期望，如：希望孩子聪明健康、品德高尚"
            rows={3}
            maxLength={200}
          />
        </div>

        {/* 提交按钮 */}
        <motion.button
          className={styles.submitBtn}
          onClick={handleSubmit}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className={styles.submitIcon}>笔</span>
          开始起名
        </motion.button>
      </div>

      {/* 聊天模式入口 */}
      <motion.div 
        className={styles.chatModeCard}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <div className={styles.chatModeHeader}>
          <span className={styles.chatModeIcon}>💬</span>
          <h3 className={styles.chatModeTitle}>新增对话模式</h3>
          <span className={styles.chatModeBadge}>🆕</span>
        </div>
        <p className={styles.chatModeDesc}>
          不想填写复杂表单？试试我们的 <strong>对话聊天模式</strong>！
          <br />
          像与一位国学大师交谈一样，通过自然对话的方式探讨起名事宜。
        </p>
        <div className={styles.chatModeFeatures}>
          <div className={styles.chatModeFeature}>
            <span className={styles.featureIcon}>🗣️</span>
            <span>自然语言对话</span>
          </div>
          <div className={styles.chatModeFeature}>
            <span className={styles.featureIcon}>🎓</span>
            <span>个性化咨询</span>
          </div>
          <div className={styles.chatModeFeature}>
            <span className={styles.featureIcon}>📜</span>
            <span>深度文化分析</span>
          </div>
        </div>
        <motion.button
          className={styles.chatModeButton}
          onClick={handleSwitchToChat}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className={styles.chatModeBtnIcon}>💬</span>
          进入对话模式
        </motion.button>
      </motion.div>

      {/* API Key 配置弹窗 */}
      {showApiSettings && (
        <ApiSettings
          required={!apiConfigStorage.hasApiKey()}
          onClose={() => {
            setShowApiSettings(false);
            setPendingSubmit(false);
          }}
          onSave={handleApiSettingsSave}
        />
      )}
    </motion.div>
  );
};

export default Home;
