import type { ColorFormat, ColorConversion } from '@color-art/types/index';

// 颜色格式验证正则表达式
const COLOR_REGEX = {
  HEX: /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/,
  RGB: /^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/,
  RGBA: /^rgba\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(0|1|0?\.\d+)\s*\)$/,
  HSL: /^hsl\(\s*(\d{1,3})\s*,\s*(\d{1,3})%\s*,\s*(\d{1,3})%\s*\)$/,
  HSLA: /^hsla\(\s*(\d{1,3})\s*,\s*(\d{1,3})%\s*,\s*(\d{1,3})%\s*,\s*(0|1|0?\.\d+)\s*\)$/,
};

/**
 * 识别颜色格式
 */
export const detectColorFormat = (color: string): ColorFormat | null => {
  const trimmed = color.trim();
  
  if (COLOR_REGEX.HEX.test(trimmed)) return 'HEX';
  if (COLOR_REGEX.RGBA.test(trimmed)) return 'RGBA';
  if (COLOR_REGEX.RGB.test(trimmed)) return 'RGB';
  if (COLOR_REGEX.HSLA.test(trimmed)) return 'HSLA';
  if (COLOR_REGEX.HSL.test(trimmed)) return 'HSL';
  
  return null;
};

/**
 * 验证颜色值是否有效
 */
export const isValidColor = (color: string, format?: ColorFormat): boolean => {
  if (format) {
    return COLOR_REGEX[format].test(color.trim());
  }
  return detectColorFormat(color) !== null;
};

/**
 * HEX 转 RGB
 */
export const hexToRgb = (hex: string): { r: number; g: number; b: number } | null => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16),
  } : null;
};

/**
 * RGB 转 HEX
 */
export const rgbToHex = (r: number, g: number, b: number): string => {
  const toHex = (n: number) => {
    const hex = Math.round(n).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
};

/**
 * RGB 转 HSL
 */
export const rgbToHsl = (r: number, g: number, b: number): { h: number; s: number; l: number } => {
  r /= 255;
  g /= 255;
  b /= 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
};

/**
 * HSL 转 RGB
 */
export const hslToRgb = (h: number, s: number, l: number): { r: number; g: number; b: number } => {
  h /= 360;
  s /= 100;
  l /= 100;

  let r: number;
  let g: number;
  let b: number;

  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };

    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;

    r = hue2rgb(p, q, h + 1 / 3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1 / 3);
  }

  return {
    r: Math.round(r * 255),
    g: Math.round(g * 255),
    b: Math.round(b * 255),
  };
};

/**
 * 解析颜色字符串为 RGB
 */
export const parseColorToRgb = (color: string): { r: number; g: number; b: number; a?: number } | null => {
  const format = detectColorFormat(color);
  
  if (!format) return null;

  switch (format) {
    case 'HEX':
      return hexToRgb(color);
      
    case 'RGB': {
      const match = color.match(COLOR_REGEX.RGB);
      if (match) {
        return {
          r: parseInt(match[1]),
          g: parseInt(match[2]),
          b: parseInt(match[3]),
        };
      }
      break;
    }
      
    case 'RGBA': {
      const match = color.match(COLOR_REGEX.RGBA);
      if (match) {
        return {
          r: parseInt(match[1]),
          g: parseInt(match[2]),
          b: parseInt(match[3]),
          a: parseFloat(match[4]),
        };
      }
      break;
    }
      
    case 'HSL': {
      const match = color.match(COLOR_REGEX.HSL);
      if (match) {
        return hslToRgb(
          parseInt(match[1]),
          parseInt(match[2]),
          parseInt(match[3])
        );
      }
      break;
    }
      
    case 'HSLA': {
      const match = color.match(COLOR_REGEX.HSLA);
      if (match) {
        const rgb = hslToRgb(
          parseInt(match[1]),
          parseInt(match[2]),
          parseInt(match[3])
        );
        return { ...rgb, a: parseFloat(match[4]) };
      }
      break;
    }
  }
  
  return null;
};

/**
 * 转换颜色到所有格式
 */
export const convertColor = (color: string, alpha: number = 1): ColorConversion | null => {
  const rgb = parseColorToRgb(color);
  
  if (!rgb) return null;

  const { r, g, b } = rgb;
  const hex = rgbToHex(r, g, b);
  const hsl = rgbToHsl(r, g, b);

  return {
    hex,
    rgb: `rgb(${r}, ${g}, ${b})`,
    rgba: `rgba(${r}, ${g}, ${b}, ${alpha})`,
    hsl: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
    hsla: `hsla(${hsl.h}, ${hsl.s}%, ${hsl.l}%, ${alpha})`,
  };
};

/**
 * 格式化颜色输出
 */
export const formatColor = (
  r: number,
  g: number,
  b: number,
  format: ColorFormat,
  alpha: number = 1
): string => {
  switch (format) {
    case 'HEX':
      return rgbToHex(r, g, b);
      
    case 'RGB':
      return `rgb(${r}, ${g}, ${b})`;
      
    case 'RGBA':
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
      
    case 'HSL': {
      const hsl = rgbToHsl(r, g, b);
      return `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
    }
      
    case 'HSLA': {
      const hsl = rgbToHsl(r, g, b);
      return `hsla(${hsl.h}, ${hsl.s}%, ${hsl.l}%, ${alpha})`;
    }
      
    default:
      return rgbToHex(r, g, b);
  }
};

/**
 * 生成随机颜色
 */
export const generateRandomColor = (): string => {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return rgbToHex(r, g, b);
};
