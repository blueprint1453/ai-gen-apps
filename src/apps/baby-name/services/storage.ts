import { NamingRecord, NamingForm, FavoriteItem, ApiConfig, ChatHistory } from '../types';

const STORAGE_KEYS = {
  HISTORY: 'baby-name-history',
  FAVORITES: 'baby-name-favorites',
  API_CONFIG: 'baby-name-api-config',
  FORM_CACHE: 'baby-name-form-cache',
  CHAT_HISTORY: 'baby-name-chat-history',
} as const;

/** 历史记录管理 */
export const historyStorage = {
  getAll(): NamingRecord[] {
    const data = localStorage.getItem(STORAGE_KEYS.HISTORY);
    return data ? JSON.parse(data) : [];
  },

  add(record: NamingRecord): void {
    const records = this.getAll();
    records.unshift(record);
    // 最多保存 50 条历史
    if (records.length > 50) records.pop();
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(records));
  },

  remove(id: string): void {
    const records = this.getAll().filter(r => r.id !== id);
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(records));
  },

  clear(): void {
    localStorage.removeItem(STORAGE_KEYS.HISTORY);
  },
};

/** 收藏管理 */
export const favoriteStorage = {
  getAll(): FavoriteItem[] {
    const data = localStorage.getItem(STORAGE_KEYS.FAVORITES);
    return data ? JSON.parse(data) : [];
  },

  add(item: FavoriteItem): void {
    const items = this.getAll();
    // 避免重复收藏（按名字判断）
    if (items.some(i => i.name.fullName === item.name.fullName)) return;
    items.unshift(item);
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(items));
  },

  remove(id: string): void {
    const items = this.getAll().filter(i => i.id !== id);
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(items));
  },

  isFavorited(fullName: string): boolean {
    return this.getAll().some(i => i.name.fullName === fullName);
  },

  updateNote(id: string, note: string): void {
    const items = this.getAll();
    const item = items.find(i => i.id === id);
    if (item) {
      item.note = note;
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(items));
    }
  },

  clear(): void {
    localStorage.removeItem(STORAGE_KEYS.FAVORITES);
  },
};

/** API 配置管理 */
export const apiConfigStorage = {
  get(): ApiConfig {
    const data = localStorage.getItem(STORAGE_KEYS.API_CONFIG);
    if (data) {
      const parsed = JSON.parse(data);
      // 兼容旧数据：如果没有 provider 字段，补充默认值
      if (!parsed.provider) {
        parsed.provider = 'deepseek';
      }
      return parsed;
    }
    return {
      provider: 'deepseek',
      apiKey: '',
      baseUrl: 'https://api.deepseek.com',
      model: 'deepseek-chat',
    };
  },

  save(config: ApiConfig): void {
    localStorage.setItem(STORAGE_KEYS.API_CONFIG, JSON.stringify(config));
  },

  /** 检查是否已配置 API Key */
  hasApiKey(): boolean {
    const config = this.get();
    return !!config.apiKey.trim();
  },
};

/** 获取今天的日期字符串 YYYY-MM-DD */
function getTodayStr(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** 起名表单缓存管理 */
export const formCacheStorage = {
  get(): Partial<NamingForm> | null {
    const data = localStorage.getItem(STORAGE_KEYS.FORM_CACHE);
    return data ? JSON.parse(data) : null;
  },

  save(form: NamingForm): void {
    localStorage.setItem(STORAGE_KEYS.FORM_CACHE, JSON.stringify(form));
  },

  /** 获取默认日期（今天） */
  getDefaultBirthDate(): string {
    return getTodayStr();
  },

  clear(): void {
    localStorage.removeItem(STORAGE_KEYS.FORM_CACHE);
  },
};

/** 聊天历史记录管理 */
export const chatHistoryStorage = {
  getAll(): ChatHistory[] {
    const data = localStorage.getItem(STORAGE_KEYS.CHAT_HISTORY);
    return data ? JSON.parse(data) : [];
  },

  /** 创建新的聊天会话 */
  createSession(title: string = '新的对话'): string {
    const sessions = this.getAll();
    const sessionId = `chat-${Date.now().toString(36)}`;
    const newSession: ChatHistory = {
      id: sessionId,
      title,
      messages: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    sessions.unshift(newSession);
    // 最多保存 20 个会话
    if (sessions.length > 20) sessions.pop();
    localStorage.setItem(STORAGE_KEYS.CHAT_HISTORY, JSON.stringify(sessions));
    return sessionId;
  },

  /** 向会话添加消息 */
  addMessage(sessionId: string, role: 'user' | 'assistant', content: string): void {
    const sessions = this.getAll();
    const sessionIndex = sessions.findIndex(s => s.id === sessionId);
    if (sessionIndex === -1) return;

    sessions[sessionIndex].messages.push({
      role,
      content,
      timestamp: Date.now(),
    });
    sessions[sessionIndex].updatedAt = Date.now();
    
    // 如果会话没有标题，根据第一条用户消息自动生成
    if (sessions[sessionIndex].title === '新的对话' && role === 'user' && content.length > 0) {
      const firstUserMessage = content.length > 30 ? content.substring(0, 30) + '...' : content;
      sessions[sessionIndex].title = firstUserMessage;
    }
    
    localStorage.setItem(STORAGE_KEYS.CHAT_HISTORY, JSON.stringify(sessions));
  },

  /** 获取指定会话的详细信息 */
  getSession(sessionId: string): ChatHistory | null {
    const sessions = this.getAll();
    return sessions.find(s => s.id === sessionId) || null;
  },

  /** 删除指定的会话 */
  removeSession(sessionId: string): void {
    const sessions = this.getAll().filter(s => s.id !== sessionId);
    localStorage.setItem(STORAGE_KEYS.CHAT_HISTORY, JSON.stringify(sessions));
  },

  /** 清除所有聊天历史 */
  clear(): void {
    localStorage.removeItem(STORAGE_KEYS.CHAT_HISTORY);
  },

  /** 更新会话标题 */
  updateTitle(sessionId: string, title: string): void {
    const sessions = this.getAll();
    const sessionIndex = sessions.findIndex(s => s.id === sessionId);
    if (sessionIndex === -1) return;

    sessions[sessionIndex].title = title;
    sessions[sessionIndex].updatedAt = Date.now();
    localStorage.setItem(STORAGE_KEYS.CHAT_HISTORY, JSON.stringify(sessions));
  },

  /** 获取最近活跃的会话（按更新时间排序） */
  getRecentSessions(limit: number = 5): ChatHistory[] {
    const sessions = this.getAll();
    return sessions
      .filter(s => s.messages.length > 0) // 只包含有消息的会话
      .sort((a, b) => b.updatedAt - a.updatedAt) // 按更新时间倒序
      .slice(0, limit);
  },
};
