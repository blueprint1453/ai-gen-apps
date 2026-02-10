import { db } from '@color-art/services/database';
import type { Favorite, HistoryRecord } from '@color-art/types/index';

export interface ExportData {
  version: string;
  exportDate: number;
  favorites: Favorite[];
  history: HistoryRecord[];
}

/**
 * 导出所有数据到 JSON 文件
 */
export const exportData = async (): Promise<void> => {
  try {
    const favorites = await db.favorites.toArray();
    const history = await db.history.toArray();

    const exportData: ExportData = {
      version: '1.0.0',
      exportDate: Date.now(),
      favorites,
      history,
    };

    const jsonString = JSON.stringify(exportData, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `color-art-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Export failed:', error);
    throw new Error('导出数据失败');
  }
};

/**
 * 验证导入的数据格式
 */
const validateImportData = (data: unknown): data is ExportData => {
  if (typeof data !== 'object' || data === null) {
    return false;
  }

  const exportData = data as ExportData;

  if (
    typeof exportData.version !== 'string' ||
    typeof exportData.exportDate !== 'number' ||
    !Array.isArray(exportData.favorites) ||
    !Array.isArray(exportData.history)
  ) {
    return false;
  }

  return true;
};

/**
 * 从 JSON 文件导入数据
 */
export const importData = async (file: File): Promise<{ success: boolean; message: string }> => {
  try {
    const text = await file.text();
    const data = JSON.parse(text);

    if (!validateImportData(data)) {
      return {
        success: false,
        message: '数据格式不正确，请选择有效的备份文件',
      };
    }

    // 清空现有数据
    await db.favorites.clear();
    await db.history.clear();

    // 导入新数据
    if (data.favorites.length > 0) {
      await db.favorites.bulkAdd(data.favorites);
    }
    if (data.history.length > 0) {
      await db.history.bulkAdd(data.history);
    }

    return {
      success: true,
      message: `成功导入 ${data.favorites.length} 个收藏和 ${data.history.length} 条历史记录`,
    };
  } catch (error) {
    console.error('Import failed:', error);
    return {
      success: false,
      message: '导入失败，请检查文件格式是否正确',
    };
  }
};

/**
 * 清空所有数据
 */
export const clearAllData = async (): Promise<void> => {
  try {
    await db.favorites.clear();
    await db.history.clear();
  } catch (error) {
    console.error('Clear data failed:', error);
    throw new Error('清空数据失败');
  }
};

/**
 * 获取数据统计信息
 */
export const getDataStats = async () => {
  try {
    const favoritesCount = await db.favorites.count();
    const historyCount = await db.history.count();

    return {
      favorites: favoritesCount,
      history: historyCount,
      total: favoritesCount + historyCount,
    };
  } catch (error) {
    console.error('Get stats failed:', error);
    return {
      favorites: 0,
      history: 0,
      total: 0,
    };
  }
};
