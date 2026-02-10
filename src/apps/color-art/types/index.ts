// 颜色格式类型
export type ColorFormat = 'HEX' | 'RGB' | 'RGBA' | 'HSL' | 'HSLA';

// 颜色数据接口
export interface Color {
  id: string;
  name: string;
  hex: string;
  rgb: { r: number; g: number; b: number };
  hsl: { h: number; s: number; l: number };
  description?: string;
}

// 颜色组接口
export interface ColorGroup {
  id: string;
  name: string;
  description: string;
  colors: Color[];
  styleName: string;
}

// 渐变类型
export type GradientType = 'linear' | 'radial';

// 渐变方向
export type GradientDirection = 'to right' | 'to left' | 'to top' | 'to bottom' | 
  'to top right' | 'to top left' | 'to bottom right' | 'to bottom left';

// 渐变色停止点
export interface GradientStop {
  color: string;
  position: number; // 0-100
}

// 渐变数据接口
export interface Gradient {
  id: string;
  name: string;
  description: string;
  type: GradientType;
  direction?: GradientDirection;
  angle?: number;
  stops: GradientStop[];
  styleName: string;
}

// 阴影数据接口
export interface Shadow {
  id: string;
  name: string;
  description: string;
  offsetX: number;
  offsetY: number;
  blur: number;
  spread: number;
  color: string;
  inset?: boolean;
  styleName: string;
}

// 收藏项类型
export type FavoriteType = 'color' | 'gradient' | 'shadow';

// 收藏项接口
export interface Favorite {
  id: string;
  type: FavoriteType;
  data: Color | Gradient | Shadow;
  createdAt: number;
  tags?: string[];
}

// 历史记录接口
export interface HistoryItem {
  id: string;
  type: FavoriteType;
  action: 'extract' | 'convert';
  data: Color | Gradient | Shadow;
  format?: ColorFormat;
  timestamp: number;
}

// 用户设置接口
export interface UserSettings {
  id: string;
  defaultColorFormat: ColorFormat;
  theme: 'light' | 'dark' | 'auto';
  enableAnimations: boolean;
  historyLimit: number;
}

// 颜色转换结果接口
export interface ColorConversion {
  hex: string;
  rgb: string;
  rgba: string;
  hsl: string;
  hsla: string;
}
