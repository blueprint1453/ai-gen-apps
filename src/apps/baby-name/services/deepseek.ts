import { NamingForm, NameResult, NamingRecord, ApiConfig } from '../types';
import { apiConfigStorage, historyStorage } from './storage';
import { buildNamingPrompt, parseAIResponse } from '../utils/prompt';

/** 生成唯一 ID */
function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

/** 测试 API Key 是否可用，发送一个极简请求验证连通性 */
export async function testApiKey(config: ApiConfig): Promise<{ ok: boolean; message: string }> {
  try {
    const response = await fetch(`${config.baseUrl}/v1/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${config.apiKey}`,
      },
      body: JSON.stringify({
        model: config.model,
        messages: [
          { role: 'user', content: '你好' },
        ],
        max_tokens: 5,
      }),
    });

    if (response.ok) {
      return { ok: true, message: '连接成功，API Key 可用' };
    }

    const errorText = await response.text();
    if (response.status === 401) {
      return { ok: false, message: 'API Key 无效或已过期，请检查后重新输入' };
    }
    if (response.status === 403) {
      return { ok: false, message: '权限不足，请检查 API Key 的访问权限' };
    }
    if (response.status === 429) {
      return { ok: false, message: 'API 请求频率超限，请稍后再试' };
    }
    return { ok: false, message: `API 请求失败 (${response.status}): ${errorText}` };
  } catch (err) {
    if (err instanceof TypeError && err.message.includes('fetch')) {
      return { ok: false, message: '网络连接失败，请检查 Base URL 是否正确' };
    }
    return { ok: false, message: `连接测试失败: ${err instanceof Error ? err.message : '未知错误'}` };
  }
}

/** 调用 AI API 生成名字 */
export async function generateNames(form: NamingForm, excludeNames: string[] = []): Promise<NamingRecord> {
  const config = apiConfigStorage.get();

  if (!config.apiKey) {
    throw new Error('请先配置 API Key');
  }

  const prompt = buildNamingPrompt(form, excludeNames);

  const response = await fetch(`${config.baseUrl}/v1/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify({
      model: config.model,
      messages: [
        {
          role: 'system',
          content: '你是一位精通中国传统文化的起名大师，擅长根据八字五行、诗词典故为宝宝起名。请严格按照要求的JSON格式输出。',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 1.0,
      max_tokens: 4096,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`API 请求失败 (${response.status}): ${errorText}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error('AI 返回内容为空');
  }

  const parsed = parseAIResponse(content);

  if (!parsed || !parsed.names || parsed.names.length === 0) {
    throw new Error('AI 返回格式异常，请重试');
  }

  const results: NameResult[] = parsed.names.map(name => ({
    id: generateId(),
    fullName: name.fullName,
    givenName: name.givenName,
    pinyin: name.pinyin,
    meaning: name.meaning,
    poemSource: name.poemSource,
    poemLine: name.poemLine,
    wuxingAnalysis: name.wuxingAnalysis,
    baziAnalysis: parsed.baziSummary,
    totalStrokes: name.totalStrokes,
    strokesDetail: name.strokesDetail,
    tonePattern: name.tonePattern,
    toneAnalysis: name.toneAnalysis,
  }));

  const record: NamingRecord = {
    id: generateId(),
    form,
    results,
    createdAt: Date.now(),
  };

  // 保存到历史记录
  historyStorage.add(record);

  return record;
}
