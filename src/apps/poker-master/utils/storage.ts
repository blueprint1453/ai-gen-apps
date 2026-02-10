/**
 * LocalStorage 数据持久化工具
 */

// 存储键名常量
const STORAGE_KEYS = {
  THEME: 'poker-master-theme',
  FAVORITES: 'poker-master-favorites',
  HISTORY: 'poker-master-history',
  PROGRESS: 'poker-master-progress',
  NOTES: 'poker-master-notes',
};

// 收藏项类型
export interface FavoriteItem {
  id: string;
  type: 'term' | 'strategy';
  title: string;
  timestamp: number;
}

// 历史记录项类型
export interface HistoryItem {
  id: string;
  type: 'calculation';
  data: {
    heroHand: string[];
    villainHand?: string[];
    communityCards: string[];
    result: {
      winRate: number;
      tieRate: number;
      loseRate: number;
    };
  };
  timestamp: number;
}

// 学习进度项类型
export interface ProgressItem {
  id: string;
  type: 'term' | 'strategy' | 'hand-rank';
  read: boolean;
  timestamp: number;
}

// 笔记项类型
export interface NoteItem {
  id: string;
  type: 'term' | 'strategy';
  content: string;
  timestamp: number;
}

/**
 * 获取主题设置
 */
export const getTheme = (): 'light' | 'dark' => {
  try {
    const theme = localStorage.getItem(STORAGE_KEYS.THEME);
    return theme === 'dark' ? 'dark' : 'light';
  } catch (error) {
    console.error('Failed to get theme:', error);
    return 'light';
  }
};

/**
 * 保存主题设置
 */
export const setTheme = (theme: 'light' | 'dark'): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  } catch (error) {
    console.error('Failed to set theme:', error);
  }
};

/**
 * 获取收藏列表
 */
export const getFavorites = (): FavoriteItem[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.FAVORITES);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to get favorites:', error);
    return [];
  }
};

/**
 * 添加收藏
 */
export const addFavorite = (item: Omit<FavoriteItem, 'timestamp'>): void => {
  try {
    const favorites = getFavorites();
    const exists = favorites.some((fav) => fav.id === item.id && fav.type === item.type);
    
    if (!exists) {
      favorites.unshift({
        ...item,
        timestamp: Date.now(),
      });
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
    }
  } catch (error) {
    console.error('Failed to add favorite:', error);
  }
};

/**
 * 移除收藏
 */
export const removeFavorite = (id: string, type: 'term' | 'strategy'): void => {
  try {
    const favorites = getFavorites();
    const filtered = favorites.filter((fav) => !(fav.id === id && fav.type === type));
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(filtered));
  } catch (error) {
    console.error('Failed to remove favorite:', error);
  }
};

/**
 * 检查是否已收藏
 */
export const isFavorite = (id: string, type: 'term' | 'strategy'): boolean => {
  try {
    const favorites = getFavorites();
    return favorites.some((fav) => fav.id === id && fav.type === type);
  } catch (error) {
    console.error('Failed to check favorite:', error);
    return false;
  }
};

/**
 * 获取历史记录
 */
export const getHistory = (): HistoryItem[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.HISTORY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to get history:', error);
    return [];
  }
};

/**
 * 添加历史记录（最多保留20条）
 */
export const addHistory = (item: Omit<HistoryItem, 'id' | 'timestamp'>): void => {
  try {
    const history = getHistory();
    const newItem: HistoryItem = {
      ...item,
      id: `history-${Date.now()}`,
      timestamp: Date.now(),
    };
    
    history.unshift(newItem);
    
    // 只保留最近20条
    if (history.length > 20) {
      history.splice(20);
    }
    
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
  } catch (error) {
    console.error('Failed to add history:', error);
  }
};

/**
 * 清空历史记录
 */
export const clearHistory = (): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify([]));
  } catch (error) {
    console.error('Failed to clear history:', error);
  }
};

/**
 * 删除单条历史记录
 */
export const removeHistory = (id: string): void => {
  try {
    const history = getHistory();
    const filtered = history.filter((item) => item.id !== id);
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Failed to remove history:', error);
  }
};

/**
 * 获取学习进度
 */
export const getProgress = (): ProgressItem[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.PROGRESS);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to get progress:', error);
    return [];
  }
};

/**
 * 标记为已读
 */
export const markAsRead = (id: string, type: 'term' | 'strategy' | 'hand-rank'): void => {
  try {
    const progress = getProgress();
    const existing = progress.find((item) => item.id === id && item.type === type);
    
    if (existing) {
      existing.read = true;
      existing.timestamp = Date.now();
    } else {
      progress.push({
        id,
        type,
        read: true,
        timestamp: Date.now(),
      });
    }
    
    localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));
  } catch (error) {
    console.error('Failed to mark as read:', error);
  }
};

/**
 * 检查是否已读
 */
export const isRead = (id: string, type: 'term' | 'strategy' | 'hand-rank'): boolean => {
  try {
    const progress = getProgress();
    const item = progress.find((p) => p.id === id && p.type === type);
    return item ? item.read : false;
  } catch (error) {
    console.error('Failed to check read status:', error);
    return false;
  }
};

/**
 * 获取笔记列表
 */
export const getNotes = (): NoteItem[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.NOTES);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to get notes:', error);
    return [];
  }
};

/**
 * 保存笔记
 */
export const saveNote = (id: string, type: 'term' | 'strategy', content: string): void => {
  try {
    const notes = getNotes();
    const existing = notes.find((note) => note.id === id && note.type === type);
    
    if (existing) {
      existing.content = content;
      existing.timestamp = Date.now();
    } else {
      notes.push({
        id,
        type,
        content,
        timestamp: Date.now(),
      });
    }
    
    localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(notes));
  } catch (error) {
    console.error('Failed to save note:', error);
  }
};

/**
 * 获取笔记
 */
export const getNote = (id: string, type: 'term' | 'strategy'): string => {
  try {
    const notes = getNotes();
    const note = notes.find((n) => n.id === id && n.type === type);
    return note ? note.content : '';
  } catch (error) {
    console.error('Failed to get note:', error);
    return '';
  }
};

/**
 * 删除笔记
 */
export const deleteNote = (id: string, type: 'term' | 'strategy'): void => {
  try {
    const notes = getNotes();
    const filtered = notes.filter((note) => !(note.id === id && note.type === type));
    localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(filtered));
  } catch (error) {
    console.error('Failed to delete note:', error);
  }
};

/**
 * 导出所有数据
 */
export const exportData = (): string => {
  try {
    const data = {
      favorites: getFavorites(),
      history: getHistory(),
      progress: getProgress(),
      notes: getNotes(),
      exportTime: new Date().toISOString(),
    };
    return JSON.stringify(data, null, 2);
  } catch (error) {
    console.error('Failed to export data:', error);
    return '';
  }
};

/**
 * 导入数据
 */
export const importData = (jsonString: string): boolean => {
  try {
    const data = JSON.parse(jsonString);
    
    if (data.favorites) {
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(data.favorites));
    }
    if (data.history) {
      localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(data.history));
    }
    if (data.progress) {
      localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(data.progress));
    }
    if (data.notes) {
      localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(data.notes));
    }
    
    return true;
  } catch (error) {
    console.error('Failed to import data:', error);
    return false;
  }
};

/**
 * 清空所有数据
 */
export const clearAllData = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEYS.FAVORITES);
    localStorage.removeItem(STORAGE_KEYS.HISTORY);
    localStorage.removeItem(STORAGE_KEYS.PROGRESS);
    localStorage.removeItem(STORAGE_KEYS.NOTES);
  } catch (error) {
    console.error('Failed to clear all data:', error);
  }
};
