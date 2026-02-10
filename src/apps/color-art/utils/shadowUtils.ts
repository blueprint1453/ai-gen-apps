import type { Shadow } from '@color-art/types/index';

/**
 * 生成 CSS box-shadow 字符串
 */
export const generateShadowCSS = (shadow: Shadow): string => {
  const { offsetX, offsetY, blur, spread, color, inset } = shadow;
  
  const parts = [
    inset ? 'inset' : '',
    `${offsetX}px`,
    `${offsetY}px`,
    `${blur}px`,
    `${spread}px`,
    color,
  ].filter(Boolean);
  
  return parts.join(' ');
};

/**
 * 生成多层阴影 CSS
 */
export const generateMultipleShadowsCSS = (shadows: Shadow[]): string => {
  return shadows.map(generateShadowCSS).join(', ');
};

/**
 * 解析 CSS box-shadow 字符串
 */
export const parseShadowCSS = (css: string): Shadow | null => {
  // 简化版解析
  const parts = css.trim().split(/\s+/);
  
  if (parts.length < 4) return null;
  
  let offset = 0;
  const inset = parts[0] === 'inset';
  if (inset) offset = 1;
  
  return {
    id: Date.now().toString(),
    name: 'Parsed Shadow',
    description: '',
    offsetX: parseInt(parts[offset]),
    offsetY: parseInt(parts[offset + 1]),
    blur: parseInt(parts[offset + 2]),
    spread: parseInt(parts[offset + 3]) || 0,
    color: parts[offset + 4] || '#000000',
    inset,
    styleName: 'Custom',
  };
};

/**
 * 创建阴影对象
 */
export const createShadow = (
  offsetX: number,
  offsetY: number,
  blur: number,
  spread: number,
  color: string,
  inset: boolean = false
): Omit<Shadow, 'id' | 'name' | 'description' | 'styleName'> => {
  return {
    offsetX,
    offsetY,
    blur,
    spread,
    color,
    inset,
  };
};
