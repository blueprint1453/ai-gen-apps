import { useState, useEffect } from 'react';
import { apiConfigStorage } from '../../services/storage';
import { testApiKey } from '../../services/deepseek';
import { ApiConfig, ApiProvider, API_PROVIDER_PRESETS } from '../../types';
import styles from './ApiSettings.module.css';

interface ApiSettingsProps {
  onClose: () => void;
  /** 保存成功后回调 */
  onSave?: () => void;
  /** 是否为必须填写模式（首次使用时无法跳过） */
  required?: boolean;
}

const providerList: ApiProvider[] = ['deepseek', 'openai', 'moonshot', 'zhipu', 'custom'];

const ApiSettings = ({ onClose, onSave, required = false }: ApiSettingsProps) => {
  const [config, setConfig] = useState<ApiConfig>({
    provider: 'deepseek',
    apiKey: '',
    baseUrl: 'https://api.deepseek.com',
    model: 'deepseek-chat',
  });
  const [showKey, setShowKey] = useState(false);
  const [error, setError] = useState('');
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ ok: boolean; message: string } | null>(null);

  useEffect(() => {
    const stored = apiConfigStorage.get();
    setConfig(stored);
  }, []);

  /** 切换厂商时自动填入预设值 */
  const handleProviderChange = (provider: ApiProvider) => {
    const preset = API_PROVIDER_PRESETS[provider];
    setConfig(prev => ({
      ...prev,
      provider,
      baseUrl: preset.baseUrl || prev.baseUrl,
      model: preset.model || prev.model,
    }));
    setError('');
    setTestResult(null);
  };

  /** 测试 API Key 连通性 */
  const handleTest = async () => {
    if (!config.apiKey.trim()) {
      setError('请先输入 API Key');
      return;
    }
    if (!config.baseUrl.trim()) {
      setError('请输入 Base URL');
      return;
    }
    if (!config.model.trim()) {
      setError('请输入模型名称');
      return;
    }

    setTesting(true);
    setError('');
    setTestResult(null);

    try {
      const result = await testApiKey(config);
      setTestResult(result);
      if (!result.ok) {
        setError(result.message);
      }
    } catch {
      setError('测试连接时发生异常，请重试');
    } finally {
      setTesting(false);
    }
  };

  /** 保存配置（保存前先测试） */
  const handleSave = async () => {
    if (!config.apiKey.trim()) {
      setError('请输入 API Key');
      return;
    }
    if (!config.baseUrl.trim()) {
      setError('请输入 Base URL');
      return;
    }
    if (!config.model.trim()) {
      setError('请输入模型名称');
      return;
    }

    // 保存前先测试 API Key 是否可用
    setTesting(true);
    setError('');
    setTestResult(null);

    try {
      const result = await testApiKey(config);
      setTestResult(result);

      if (!result.ok) {
        setError(result.message);
        setTesting(false);
        return;
      }
    } catch {
      setError('测试连接时发生异常，请重试');
      setTesting(false);
      return;
    }

    setTesting(false);

    // 测试通过，保存配置
    apiConfigStorage.save(config);
    setTimeout(() => {
      onSave?.();
      onClose();
    }, 600);
  };

  const currentPreset = API_PROVIDER_PRESETS[config.provider];

  return (
    <div className={styles.overlay} onClick={required ? undefined : onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>⚙ API 设置</h2>
          {!required && (
            <button className={styles.closeBtn} onClick={onClose}>✕</button>
          )}
        </div>

        {required && (
          <div className={styles.requiredTip}>
            🔑 首次使用需要配置 API Key，请选择模型厂商并输入对应的 API Key
          </div>
        )}

        <div className={styles.body}>
          {/* 厂商选择 */}
          <div className={styles.field}>
            <label className={styles.label}>模型厂商</label>
            <div className={styles.providerGroup}>
              {providerList.map(p => (
                <button
                  key={p}
                  className={`${styles.providerBtn} ${config.provider === p ? styles.providerActive : ''}`}
                  onClick={() => handleProviderChange(p)}
                  disabled={testing}
                >
                  {API_PROVIDER_PRESETS[p].label}
                </button>
              ))}
            </div>
          </div>

          {/* API Key */}
          <div className={styles.field}>
            <label className={styles.label}>API Key</label>
            <div className={styles.inputGroup}>
              <input
                type={showKey ? 'text' : 'password'}
                className={styles.input}
                value={config.apiKey}
                onChange={e => {
                  setConfig({ ...config, apiKey: e.target.value });
                  setError('');
                  setTestResult(null);
                }}
                placeholder={currentPreset.placeholder}
                disabled={testing}
              />
              <button
                className={styles.toggleBtn}
                onClick={() => setShowKey(!showKey)}
              >
                {showKey ? '🙈' : '👁'}
              </button>
            </div>
          </div>

          {/* Base URL */}
          <div className={styles.field}>
            <label className={styles.label}>Base URL</label>
            <input
              type="text"
              className={styles.input}
              value={config.baseUrl}
              onChange={e => {
                setConfig({ ...config, baseUrl: e.target.value });
                setTestResult(null);
              }}
              placeholder="https://api.example.com"
              disabled={testing}
            />
          </div>

          {/* 模型 */}
          <div className={styles.field}>
            <label className={styles.label}>模型</label>
            <input
              type="text"
              className={styles.input}
              value={config.model}
              onChange={e => {
                setConfig({ ...config, model: e.target.value });
                setTestResult(null);
              }}
              placeholder="模型名称"
              disabled={testing}
            />
          </div>

          {/* 测试结果提示 */}
          {testResult?.ok && (
            <div className={styles.successTip}>✅ {testResult.message}</div>
          )}

          {/* 错误提示 */}
          {error && <div className={styles.errorTip}>❌ {error}</div>}
        </div>

        <div className={styles.footer}>
          <button
            className={styles.testBtn}
            onClick={handleTest}
            disabled={testing}
          >
            {testing ? '⏳ 测试中...' : '🔗 测试连接'}
          </button>
          <div className={styles.footerRight}>
            {!required && (
              <button className={styles.cancelBtn} onClick={onClose} disabled={testing}>
                取消
              </button>
            )}
            <button
              className={styles.saveBtn}
              onClick={handleSave}
              disabled={testing}
            >
              {testing ? '⏳ 验证中...' : required ? '验证并开始使用' : '验证并保存'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApiSettings;
