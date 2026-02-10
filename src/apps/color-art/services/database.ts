import Dexie, { Table } from 'dexie';
import type { Favorite, HistoryItem, UserSettings } from '@color-art/types/index';

// 定义数据库类
export class ColorArtDatabase extends Dexie {
  favorites!: Table<Favorite, string>;
  history!: Table<HistoryItem, string>;
  settings!: Table<UserSettings, string>;

  constructor() {
    super('ColorArtDB');
    
    // 定义数据库版本和结构
    this.version(1).stores({
      favorites: 'id, type, createdAt, *tags',
      history: 'id, type, action, timestamp',
      settings: 'id',
    });
  }
}

// 创建数据库实例
export const db = new ColorArtDatabase();

// 初始化默认设置
export const initializeDefaultSettings = async (): Promise<void> => {
  const existingSettings = await db.settings.get('default');
  
  if (!existingSettings) {
    await db.settings.add({
      id: 'default',
      defaultColorFormat: 'HEX',
      theme: 'auto',
      enableAnimations: true,
      historyLimit: 100,
    });
  }
};

// 数据库初始化函数
export const initDatabase = async (): Promise<void> => {
  try {
    await db.open();
    await initializeDefaultSettings();
    console.log('✅ Database initialized successfully');
  } catch (error) {
    console.error('❌ Failed to initialize database:', error);
    throw error;
  }
};
