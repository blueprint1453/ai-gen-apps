/** 性别类型 */
export type Gender = 'male' | 'female' | 'neutral';

/** 名字字数 */
export type NameLength = 'single' | 'double' | 'any';

/** 风格偏好 */
export type NameStyle = 'poetic' | 'modern' | 'grand' | 'literary';

/** 五行 */
export type WuXing = 'gold' | 'wood' | 'water' | 'fire' | 'earth';

/** 十二时辰 */
export type ShiChen =
  | 'zi' | 'chou' | 'yin' | 'mao'
  | 'chen' | 'si' | 'wu' | 'wei'
  | 'shen' | 'you' | 'xu' | 'hai'
  | 'unknown';

/** 时辰显示映射 */
export const ShiChenLabels: Record<ShiChen, string> = {
  zi: '子时 (23:00-01:00)',
  chou: '丑时 (01:00-03:00)',
  yin: '寅时 (03:00-05:00)',
  mao: '卯时 (05:00-07:00)',
  chen: '辰时 (07:00-09:00)',
  si: '巳时 (09:00-11:00)',
  wu: '午时 (11:00-13:00)',
  wei: '未时 (13:00-15:00)',
  shen: '申时 (15:00-17:00)',
  you: '酉时 (17:00-19:00)',
  xu: '戌时 (19:00-21:00)',
  hai: '亥时 (21:00-23:00)',
  unknown: '不确定',
};

/** 风格显示映射 */
export const NameStyleLabels: Record<NameStyle, string> = {
  poetic: '诗词典雅',
  modern: '现代简约',
  grand: '大气响亮',
  literary: '文艺清新',
};

/** 五行显示映射 */
export const WuXingLabels: Record<WuXing, string> = {
  gold: '金',
  wood: '木',
  water: '水',
  fire: '火',
  earth: '土',
};

/** 用户输入表单 */
export interface NamingForm {
  surname: string;           // 姓氏
  gender: Gender;            // 性别
  birthDate: string;         // 出生日期 YYYY-MM-DD
  birthTime: ShiChen;        // 出生时辰
  nameLength: NameLength;    // 期望字数
  style: NameStyle;          // 风格偏好
  specifiedChar: string;     // 指定用字
  avoidChars: string;        // 避讳字
  wuxingPrefer: WuXing[];    // 五行喜用
  extraWish: string;         // 附加期望
}

/** AI 返回的单个名字结果 */
export interface NameResult {
  id: string;                // 唯一ID
  fullName: string;          // 完整姓名
  givenName: string;         // 名（不含姓）
  pinyin: string;            // 拼音
  meaning: string;           // 寓意解读
  poemSource: string;        // 诗词出处
  poemLine: string;          // 出处原文
  wuxingAnalysis: string;    // 五行分析
  baziAnalysis: string;      // 八字分析
  totalStrokes: number;      // 总笔画数
  strokesDetail: string;     // 笔画详情（每字笔画）
  tonePattern: string;       // 声调组合（如"阴平-去声-阳平"）
  toneAnalysis: string;      // 读音声调分析
}

/** 生成记录（包含表单 + 结果） */
export interface NamingRecord {
  id: string;                // 记录ID
  form: NamingForm;          // 用户输入
  results: NameResult[];     // 生成的名字列表
  createdAt: number;         // 创建时间戳
}

/** 收藏项 */
export interface FavoriteItem {
  id: string;                // 收藏ID
  name: NameResult;          // 名字详情
  form: NamingForm;          // 关联的表单信息
  createdAt: number;         // 收藏时间戳
  note: string;              // 用户备注
}

/** 支持的模型厂商 */
export type ApiProvider = 'deepseek' | 'openai' | 'moonshot' | 'zhipu' | 'custom';

/** 厂商预设信息 */
export interface ProviderPreset {
  label: string;
  baseUrl: string;
  model: string;
  placeholder: string;  // API Key 输入提示
}

/** 模型厂商预设配置 */
export const API_PROVIDER_PRESETS: Record<ApiProvider, ProviderPreset> = {
  deepseek: {
    label: 'DeepSeek',
    baseUrl: 'https://api.deepseek.com',
    model: 'deepseek-chat',
    placeholder: '请输入 DeepSeek API Key（sk-...）',
  },
  openai: {
    label: 'OpenAI',
    baseUrl: 'https://api.openai.com',
    model: 'gpt-4o-mini',
    placeholder: '请输入 OpenAI API Key（sk-...）',
  },
  moonshot: {
    label: 'Moonshot（月之暗面）',
    baseUrl: 'https://api.moonshot.cn',
    model: 'moonshot-v1-8k',
    placeholder: '请输入 Moonshot API Key',
  },
  zhipu: {
    label: '智谱 AI（GLM）',
    baseUrl: 'https://open.bigmodel.cn/api/paas',
    model: 'glm-4-flash',
    placeholder: '请输入智谱 API Key',
  },
  custom: {
    label: '自定义',
    baseUrl: '',
    model: '',
    placeholder: '请输入 API Key 或 Token',
  },
};

/** API 配置（支持多厂商） */
export interface ApiConfig {
  provider: ApiProvider;
  apiKey: string;
  baseUrl: string;
  model: string;
}

/** 聊天消息类型 */
export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

/** 聊天会话历史 */
export interface ChatHistory {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: number;
  updatedAt: number;
}

/** 聊天模式的状态类型 */
export interface ChatState {
  currentSessionId: string | null;
  messages: ChatMessage[];
  isLoading: boolean;
  error: string | null;
}

/** 聊天API响应类型 */
export interface ChatApiResponse {
  id: string;
  content: string;
  timestamp: number;
  status: 'success' | 'error' | 'sending';
  errorMessage?: string;
}

/** 向后兼容别名 */
export type DeepSeekConfig = ApiConfig;
