import {
  NamingForm,
  NameStyleLabels,
  WuXingLabels,
  ShiChenLabels,
} from '../types';

/** 构建发送给 DeepSeek 的 prompt */
export function buildNamingPrompt(form: NamingForm, excludeNames: string[] = []): string {
  const genderText = form.gender === 'male' ? '男宝宝' : form.gender === 'female' ? '女宝宝' : '性别不限';
  const nameLengthText = form.nameLength === 'single' ? '单字名（姓+1字）' : form.nameLength === 'double' ? '双字名（姓+2字）' : '不限';
  const styleText = NameStyleLabels[form.style];
  const shiChenText = ShiChenLabels[form.birthTime];
  const wuxingText = form.wuxingPrefer.length > 0
    ? form.wuxingPrefer.map(w => WuXingLabels[w]).join('、')
    : '无特殊偏好';

  return `你是一位精通中国传统文化、诗词典故、易经八字的资深起名大师。请根据以下信息为宝宝起名。

## 宝宝信息
- 姓氏：${form.surname}
- 性别：${genderText}
- 出生日期：${form.birthDate}
- 出生时辰：${shiChenText}
- 期望字数：${nameLengthText}
- 风格偏好：${styleText}
${form.specifiedChar ? `- 指定用字：${form.specifiedChar}（名字中须包含此字）` : ''}
${form.avoidChars ? `- 避讳字：${form.avoidChars}（名字中不可使用这些字）` : ''}
- 五行喜用：${wuxingText}
${form.extraWish ? `- 父母期望：${form.extraWish}` : ''}

## 要求
1. 请生成 **5** 个高质量的名字
2. 根据出生日期和时辰，推算八字和五行，并结合起名
3. 每个名字需要有真实的诗词典故出处（请确保出处准确）
4. 名字用字应避开生僻字，读音和谐优美
5. 如有指定用字，至少3个名字须包含该字
6. 如有避讳字，所有名字均不可包含
7. 每个名字必须具有独特性和创意，不要给出常见的大众化名字
${excludeNames.length > 0 ? `8. **重要：以下名字已经生成过，请不要重复，必须给出全新的、不同的名字：${excludeNames.join('、')}**` : ''}

（本次生成编号：${Date.now()}-${Math.random().toString(36).slice(2, 8)}）

## 输出格式
请严格按照以下 JSON 格式输出，不要输出任何其他内容：

\`\`\`json
{
  "baziSummary": "对宝宝八字五行的简要分析（2-3句话）",
  "names": [
    {
      "fullName": "完整姓名",
      "givenName": "名（不含姓）",
      "pinyin": "完整拼音（带声调，如 zhāng yǔ xúan）",
      "meaning": "名字的寓意解读（50-80字）",
      "poemSource": "出处书名/诗词名，如《唐诗三百首·春望》",
      "poemLine": "出处原文，如'国破山河在，城春草木深'",
      "wuxingAnalysis": "该名字的五行属性分析",
      "totalStrokes": 25,
      "strokesDetail": "张(7画) 宇(6画) 轩(7画)",
      "tonePattern": "阴平-上声-阳平",
      "toneAnalysis": "声调起伏有致的分析（20-30字）"
    }
  ]
}
\`\`\``;
}

/** 解析 AI 返回的 JSON 内容 */
export function parseAIResponse(content: string): {
  baziSummary: string;
  names: Array<{
    fullName: string;
    givenName: string;
    pinyin: string;
    meaning: string;
    poemSource: string;
    poemLine: string;
    wuxingAnalysis: string;
    totalStrokes: number;
    strokesDetail: string;
    tonePattern: string;
    toneAnalysis: string;
  }>;
} | null {
  try {
    // 尝试提取 JSON 块
    const jsonMatch = content.match(/```json\s*([\s\S]*?)\s*```/);
    const jsonStr = jsonMatch ? jsonMatch[1] : content;
    return JSON.parse(jsonStr.trim());
  } catch {
    // 尝试直接解析
    try {
      return JSON.parse(content.trim());
    } catch {
      console.error('无法解析AI返回内容:', content);
      return null;
    }
  }
}

// ======================= 起名提示词模板参考 =======================

/** 
 * 模板1：诗意文化深度版 - 强化诗词典故和文化内涵
 * 特点：强调诗词出处、文化典故、历史名人，输出更详细的文学分析
 */
export function buildPoeticCulturePrompt(form: NamingForm, excludeNames: string[] = []): string {
  const genderText = form.gender === 'male' ? '男宝宝' : form.gender === 'female' ? '女宝宝' : '性别不限';
  const nameLengthText = form.nameLength === 'single' ? '单字名（姓+1字）' : form.nameLength === 'double' ? '双字名（姓+2字）' : '不限';
  const styleText = NameStyleLabels[form.style];
  const shiChenText = ShiChenLabels[form.birthTime];
  const wuxingText = form.wuxingPrefer.length > 0
    ? form.wuxingPrefer.map(w => WuXingLabels[w]).join('、')
    : '无特殊偏好';

  return `你是一位国学大师、古典诗词研究专家。请为新生儿创作富有诗情画意、文化底蕴深厚的名字。

## 人文背景
- 家族姓氏：${form.surname}（追溯此姓的历史渊源）
- 性别：${genderText}
- 名字字数：${nameLengthText}
- 出生时辰：${shiChenText}
- 风格偏好：${styleText}（注重文学性、诗意、古典美感）
- 五行偏好：${wuxingText}

## 创作要求
- 名字必须有明确的古典文学出处（唐诗宋词、诗经楚辞、汉赋元曲等）
- 每个名字提供完整的诗词原文和精确的文献来源（如：出自《诗经·小雅·鹿鸣》）
- 深度解析名字的文化象征和历史典故
- 分析名字在古典文学中的意象和美学价值
- 结合八字时辰，提供专业的文化解读

## 输出格式
请严格按以下 JSON 格式输出，包含 10 个高质量的名字建议：

\`\`\`json
[
  {
    "fullName": "姓氏 + 名", 
    "pinyin": "拼音标注",
    "meaning": "文化寓意解读（300字以上）",
    "poemSource": "诗词出处（精确到篇目和原文）",
    "poemLine": "原文诗句",
    "wuxingAnalysis": "五行分析（结合五行偏好）",
    "baziAnalysis": "八字时辰分析（结合出生时间）",
    "totalStrokes": 总笔画数,
    "strokesDetail": "笔画详情（如：张(7)+文(4)=11画）",
    "tonePattern": "声调组合（如：阴平-去声-阳平）",
    "toneAnalysis": "读音声调分析（平仄韵律、朗朗上口程度）"
  }
]
\`\`\`

注意：${excludeNames.length > 0 ? `以下名字已被排除，请不要重复建议：${excludeNames.join('、')}` : '无特定排除名字'}`;
}

/**
 * 模板2：现代创意简约版 - 适合现代审美，表达简洁直接
 * 特点：去掉繁琐细节，强调创意、独特性、现代感
 */
export function buildModernCreativePrompt(form: NamingForm, excludeNames: string[] = []): string {
  const genderText = form.gender === 'male' ? '男孩' : form.gender === 'female' ? '女孩' : '性别不限';
  
  return `作为现代创意命名专家，请为新生儿设计独具创意、符合当代审美的名字。

【基本信息】
- 姓氏：${form.surname}
- 性别：${genderText}
- 出生日期：${form.birthDate}
${form.extraWish ? `- 父母期望：${form.extraWish}` : ''}

【核心要求】
1. 创意优先：避免常见名字，追求独特性和新鲜感
2. 现代气质：名字要体现当代精神，避免过于古旧
3. 简洁有力：用字精炼，寓意明确，易于记忆
4. 国际化考量：拼音要易于外国人发音
5. 未来感：考虑名字在未来20-30年的适应性

${excludeNames.length > 0 ? `【避用名单】${excludeNames.join('、')}` : ''}

【输出格式】
\`\`\`json
{
  "designConcept": "整体设计理念（50字）",
  "modernFeatures": "现代性体现（简约/科技感/国际化等）",
  "names": [
    {
      "fullName": "完整姓名",
      "meaning": "寓意（30字内）",
      "creativeHighlights": "创意亮点（如：新造字组合、罕见字义等）",
      "modernAppeal": "现代感描述",
      "internationalPronunciation": "国际音标近似发音",
      "futureFit": "未来适应性分析",
      "uniquenessScore": "独特性评分（1-10）",
      "recommendedContexts": "适用场景（如：科技行业、艺术领域等）"
    }
  ]
}
\`\`\``;
}

/**
 * 模板3：结构化可扩展版 - 模块化设计，易于添加新功能
 * 特点：采用模块化结构，每个部分独立，方便扩展新字段
 */
export function buildStructuredExtensiblePrompt(form: NamingForm, excludeNames: string[] = []): string {
  // 基础信息模块
  const baseInfo = `## 基础信息模块
- 姓氏模块：${form.surname}
- 性别模块：${form.gender === 'male' ? '男' : form.gender === 'female' ? '女' : '不限'}
- 生辰模块：${form.birthDate} ${ShiChenLabels[form.birthTime]}
- 字数模块：${form.nameLength === 'single' ? '单字' : form.nameLength === 'double' ? '双字' : '不限'}`;

  // 偏好设置模块
  const preferenceModules = [];
  if (form.style) preferenceModules.push(`- 风格模块：${NameStyleLabels[form.style]}`);
  if (form.wuxingPrefer.length > 0) preferenceModules.push(`- 五行模块：${form.wuxingPrefer.map(w => WuXingLabels[w]).join('、')}`);
  if (form.specifiedChar) preferenceModules.push(`- 指定字模块：${form.specifiedChar}`);
  if (form.avoidChars) preferenceModules.push(`- 避讳模块：${form.avoidChars}`);
  if (form.extraWish) preferenceModules.push(`- 期望模块：${form.extraWish}`);

  return `你是一个模块化命名系统，请按照以下模块结构生成名字。

${baseInfo}

${preferenceModules.length > 0 ? `## 偏好设置模块
${preferenceModules.join('\n')}` : ''}

## 核心规则模块
1. 模块独立性：每个名字应展示不同模块特点
2. 扩展兼容性：名字结构应能容纳未来新增模块
3. 数据标准化：输出严格遵循JSON Schema
4. 质量控制：每个名字需通过多重校验

${excludeNames.length > 0 ? `## 去重模块
已生成：${excludeNames.join('、')}` : ''}

## 结构化输出
\`\`\`json
{
  "metadata": {
    "templateVersion": "1.0",
    "modulesUsed": ["baseInfo", ${preferenceModules.length > 0 ? '"preferences"' : ''}],
    "generationId": "${Date.now()}"
  },
  "names": [
    {
      "fullName": "完整姓名",
      "moduleContributions": {
        "baseInfo": "基础信息如何体现",
        "preferences": "偏好设置如何满足",
        "extensions": "支持哪些扩展模块（如：生肖、星座等）"
      },
      "validationChecks": {
        "uniqueness": true,
        "compatibility": true,
        "extensibility": true
      },
      "structuredData": {
        "components": ["姓", "名"],
        "attributes": {},
        "extensionSlots": []
      }
    }
  ]
}
\`\`\``;
}

/**
 * 模板4：生肖主题专版 - 结合生肖文化的特色命名
 * 特点：强化生肖元素，突出年度文化特色
 */
export function buildZodiacThemePrompt(form: NamingForm, excludeNames: string[] = []): string {
  const year = new Date(form.birthDate).getFullYear();
  const zodiacMap: Record<number, string> = {
    2026: "马", 2025: "蛇", 2024: "龙", 2023: "兔", 2022: "虎", 2021: "牛"
  };
  const zodiac = zodiacMap[year] || "生肖" + (year % 12);
  
  return `你是一位精通生肖文化的命名大师，请为${zodiac}年出生的宝宝起名。

## 生肖文化背景
- 出生年份：${year}年（${zodiac}年）
- ${zodiac}年特点：${zodiac}年生肖的性格特征、吉祥象征
- 五行结合：${form.wuxingPrefer.length > 0 ? form.wuxingPrefer.map(w => WuXingLabels[w]).join('、') : '默认五行'}与${zodiac}的相生关系

## 命名核心原则
1. **生肖契合**：名字要体现${zodiac}的正面特质（如龙年体现"腾飞"、虎年体现"威猛"）
2. **年度特色**：结合${year}年的特殊文化意义
3. **生肖忌讳**：避免与${zodiac}相冲相克的字根字义
4. **吉祥象征**：融入${zodiac}的吉祥物、神话传说元素
5. **时代融合**：传统生肖文化与现代审美的结合

${form.extraWish ? `## 家庭期望
${form.extraWish}` : ''}

${excludeNames.length > 0 ? `## 已用名字
${excludeNames.join('、')}` : ''}

## 生肖专题输出
\`\`\`json
{
  "zodiacAnalysis": "${zodiac}年出生者的命理特点（80字）",
  "yearSignificance": "${year}年的特殊文化意义",
  "zodiacCompatibility": "${form.surname}姓与${zodiac}的契合度分析",
  "names": [
    {
      "fullName": "完整姓名",
      "zodiacConnection": "如何体现${zodiac}特质（40字）",
      "zodiacSymbolism": "使用的生肖象征元素",
      "yearTheme": "${year}年度特色的体现",
      "auspiciousness": "吉祥寓意分析",
      "tabooAvoidance": "避讳的字根字义说明",
      "modernAdaptation": "传统生肖的现代表达",
      "zodiacScore": "生肖契合度评分（1-10）"
    }
  ]
}
\`\`\``;
}

/**
 * 模板5：快速测试轻量版 - 简化但实用，用于快速验证
 * 特点：最简化的需求，快速生成验证概念
 */
export function buildQuickTestPrompt(form: NamingForm, excludeNames: string[] = []): string {
  return `快速生成${form.surname}姓名字，要求简洁实用。

【精简需求】
- 姓氏：${form.surname}
- 性别：${form.gender === 'male' ? '男' : form.gender === 'female' ? '女' : '不限'}
${form.nameLength === 'single' ? '- 单字名' : form.nameLength === 'double' ? '- 双字名' : ''}
${form.style ? `- 风格：${NameStyleLabels[form.style]}` : ''}
${form.extraWish ? `- 期望：${form.extraWish}` : ''}

【基本要求】
1. 名字要通顺易读
2. 避免生僻字
3. 寓意积极向上
${excludeNames.length > 0 ? `4. 不要重复：${excludeNames.join('、')}` : ''}

【速记格式】
\`\`\`json
{
  "quickNames": [
    {
      "name": "全名",
      "meaning": "简意（10字内）",
      "pinyin": "拼音（无声调）",
      "note": "备注"
    }
  ]
}
\`\`\``;
}

// 辅助函数：获取所有可用的模板函数
export const namingTemplates = {
  default: buildNamingPrompt,
  poeticCulture: buildPoeticCulturePrompt,
  modernCreative: buildModernCreativePrompt,
  structuredExtensible: buildStructuredExtensiblePrompt,
  zodiacTheme: buildZodiacThemePrompt,
  quickTest: buildQuickTestPrompt
};

// 类型定义：模板选项
export type NamingTemplateType = keyof typeof namingTemplates;

/** 根据模板类型构建提示词 */
export function buildPromptByTemplate(
  templateType: NamingTemplateType,
  form: NamingForm,
  excludeNames: string[] = []
): string {
  const templateFunc = namingTemplates[templateType];
  return templateFunc(form, excludeNames);
}
