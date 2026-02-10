import type { Gradient, GradientStop } from '@color-art/types/index';

/**
 * 生成 CSS 线性渐变字符串
 */
export const generateLinearGradient = (gradient: Gradient): string => {
  const { direction, angle, stops } = gradient;
  
  const directionStr = angle !== undefined ? `${angle}deg` : direction || 'to right';
  const stopsStr = stops
    .map((stop: GradientStop) => `${stop.color} ${stop.position}%`)
    .join(', ');
  
  return `linear-gradient(${directionStr}, ${stopsStr})`;
};

/**
 * 生成 CSS 径向渐变字符串
 */
export const generateRadialGradient = (gradient: Gradient): string => {
  const { stops } = gradient;
  
  const stopsStr = stops
    .map((stop: GradientStop) => `${stop.color} ${stop.position}%`)
    .join(', ');
  
  return `radial-gradient(circle, ${stopsStr})`;
};

/**
 * 生成渐变 CSS 字符串
 */
export const generateGradientCSS = (gradient: Gradient): string => {
  return gradient.type === 'linear'
    ? generateLinearGradient(gradient)
    : generateRadialGradient(gradient);
};

/**
 * 解析 CSS 渐变字符串
 */
export const parseGradientCSS = (css: string): Gradient | null => {
  // 简化版解析，实际项目中可能需要更复杂的解析逻辑
  const isLinear = css.startsWith('linear-gradient');
  const isRadial = css.startsWith('radial-gradient');
  
  if (!isLinear && !isRadial) return null;
  
  // 这里返回一个基本结构，实际解析需要更复杂的逻辑
  return {
    id: Date.now().toString(),
    name: 'Parsed Gradient',
    description: '',
    type: isLinear ? 'linear' : 'radial',
    stops: [],
    styleName: 'Custom',
  };
};

/**
 * 生成渐变色停止点数组
 */
export const generateGradientStops = (
  colors: string[],
  evenDistribution: boolean = true
): GradientStop[] => {
  if (evenDistribution) {
    const step = 100 / (colors.length - 1);
    return colors.map((color, index) => ({
      color,
      position: Math.round(index * step),
    }));
  }
  
  // 自定义分布逻辑可以在这里实现
  return colors.map((color, index) => ({
    color,
    position: (index / (colors.length - 1)) * 100,
  }));
};
