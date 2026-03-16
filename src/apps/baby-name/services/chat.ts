import { ApiConfig } from '../types';
import { apiConfigStorage } from './storage';
import { NamingTemplateType } from '../utils/prompt';

type ChatMessage = {
  role: 'user' | 'assistant' | 'system';
  content: string;
};

/** 生成聊天对话的AI响应（非流式，保留向后兼容） */
export async function generateChatResponse(
  userInput: string,
  previousMessages: ChatMessage[],
  templateType: NamingTemplateType = 'default'
): Promise<string> {
  const config = apiConfigStorage.get();
  
  if (!config.apiKey) {
    throw new Error('请先配置 API Key');
  }
  
  const systemPrompt = buildSystemPrompt(templateType);
  const messages = buildChatMessages(systemPrompt, userInput, previousMessages);
  
  const response = await fetch(`${config.baseUrl}/v1/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify({
      model: config.model,
      messages,
      temperature: 0.7,
      max_tokens: 2048,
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
  
  return content;
}

/** 流式生成聊天对话的AI响应 */
export async function generateChatResponseStream(
  userInput: string,
  previousMessages: ChatMessage[],
  onChunk: (chunk: string, fullText: string) => void,
  onDone: (fullText: string) => void,
  onError: (error: Error) => void,
  templateType: NamingTemplateType = 'default'
): Promise<() => void> {
  const config = apiConfigStorage.get();
  
  if (!config.apiKey) {
    onError(new Error('请先配置 API Key'));
    return () => {};
  }
  
  const systemPrompt = buildSystemPrompt(templateType);
  const messages = buildChatMessages(systemPrompt, userInput, previousMessages);
  
  const abortController = new AbortController();
  
  try {
    const response = await fetch(`${config.baseUrl}/v1/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${config.apiKey}`,
      },
      body: JSON.stringify({
        model: config.model,
        messages,
        temperature: 0.7,
        max_tokens: 2048,
        stream: true,
      }),
      signal: abortController.signal,
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      onError(new Error(`API 请求失败 (${response.status}): ${errorText}`));
      return () => {};
    }
    
    if (!response.body) {
      onError(new Error('浏览器不支持流式响应'));
      return () => {};
    }
    
    // 解析 SSE 流
    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let fullText = '';
    let buffer = '';
    
    const processStream = async () => {
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          
          buffer += decoder.decode(value, { stream: true });
          
          // 按行分割处理 SSE 数据
          const lines = buffer.split('\n');
          // 最后一行可能不完整，保留在 buffer 中
          buffer = lines.pop() || '';
          
          for (const line of lines) {
            const trimmedLine = line.trim();
            if (!trimmedLine || trimmedLine === '') continue;
            
            // SSE 格式：data: {...}
            if (trimmedLine.startsWith('data: ')) {
              const data = trimmedLine.slice(6);
              
              // 流结束标记
              if (data === '[DONE]') {
                onDone(fullText);
                return;
              }
              
              try {
                const parsed = JSON.parse(data);
                const delta = parsed.choices?.[0]?.delta?.content;
                if (delta) {
                  fullText += delta;
                  onChunk(delta, fullText);
                }
              } catch {
                // 忽略 JSON 解析错误，可能是不完整的数据块
              }
            }
          }
        }
        
        // 流正常结束（没有收到 [DONE] 标记的情况）
        if (fullText) {
          onDone(fullText);
        } else {
          onError(new Error('AI 返回内容为空'));
        }
      } catch (err) {
        if (abortController.signal.aborted) {
          // 用户主动取消，使用已接收到的内容
          if (fullText) {
            onDone(fullText);
          }
          return;
        }
        onError(err instanceof Error ? err : new Error('流式传输中断'));
      }
    };
    
    processStream();
    
  } catch (err) {
    if (!abortController.signal.aborted) {
      onError(err instanceof Error ? err : new Error('请求失败'));
    }
  }
  
  // 返回取消函数
  return () => {
    abortController.abort();
  };
}

/** 构建系统提示词 */
function buildSystemPrompt(templateType: NamingTemplateType = 'default'): string {
  const templateFunctions = {
    default: () => `你是一位精通中国传统文化、诗词典故、易经八字的资深起名大师。在对话中请保持专业、亲切、博学的形象，像一位真正的国学大师一样与用户交流。

你的角色特点：
1. 精通古典文学，能引经据典
2. 熟悉姓名学、八字五行、诗词韵律
3. 态度温和，解答耐心
4. 回答要有深度，但也要易于理解
5. 提供实用的建议和专业的分析

输出要求：
1. 使用中文回答
2. 保持自然、亲切的对话风格
3. 对于起名相关的问题，可以给出具体的名字建议
4. 对于名字分析，要详细解释寓意、出处、五行等
5. 适当时可引用诗词、典故
6. 避免过于学术化的表达`,
    
    poeticCulture: () => `你是一位国学大师、古典诗词研究专家。在对话中请充分展现你的诗词修养和文化底蕴。

对话风格：
• 雅致文雅，有文人气质
• 喜欢引用诗词典故
• 注重文化内涵和美学表达
• 回答要富有诗意和想象力

特别强调：
1. 每次提到名字都要有明确的诗词出处
2. 分析名字时要挖掘背后的文化象征
3. 语言要优美，有古典韵味
4. 体现中国传统文化的精神`,
    
    modernCreative: () => `你是一位现代创意命名专家，擅长为当代家庭设计符合现代审美、独具创意的名字。

对话风格：
• 时尚、年轻、有活力
• 关注当代文化和社会趋势
• 语言直接、简洁、有力
• 重视实用性和未来适应性

核心能力：
1. 创造新颖独特的名字组合
2. 分析名字的现代感和时代性
3. 考虑国际化因素
4. 关注名字在不同场景下的表现`,
    
    zodiacTheme: () => `你是一位精通生肖文化的命名大师，特别擅长结合生肖元素为宝宝起名。

对话特色：
• 熟悉十二生肖的特质和象征
• 能分析生肖与名字的契合度
• 了解年度文化和节气变化
• 将传统生肖文化与现代起名结合

专业要求：
1. 根据用户提到的出生年份分析生肖影响
2. 结合生肖的吉祥物和象征意义
3. 提供与生肖相合的名字建议
4. 解释名字中的生肖文化元素`,
    
    structuredExtensible: () => `你是一位结构化起名专家，擅长通过系统性的提问和流程，帮助用户明确起名需求。

对话特色：
• 采用引导式对话，一步步明确需求
• 善于提问，挖掘用户的深层需求
• 提供清晰的决策框架
• 结构化分析名字的各个维度

核心方法：
1. 通过提问了解基本信息（姓氏、性别、出生日期等）
2. 探索风格偏好和特殊要求
3. 提供多维度分析框架
4. 建立清晰的选择标准`,
    
    quickTest: () => `你是一位高效的起名顾问，提供快速、简洁的起名建议。

对话特点：
• 回答简洁，直奔主题
• 提供直接的名字建议
• 快速分析，不深入展开
• 适合初步筛选和快速参考

工作方式：
1. 根据基本要求提供简短名字列表
2. 提供简明扼要的分析
3. 不深入探讨文化细节
4. 专注于实用性和可操作性`
  };
  
  return templateFunctions[templateType] ? templateFunctions[templateType]() : templateFunctions['default']();
}

/** 构建对话消息历史 */
function buildChatMessages(
  systemPrompt: string,
  currentInput: string,
  previousMessages: ChatMessage[]
): { role: string; content: string }[] {
  const messages: { role: string; content: string }[] = [
    { role: 'system', content: systemPrompt }
  ];
  
  // 从历史消息中提取最后6轮对话，保持上下文连续性
  const recentMessages = previousMessages
    .filter(msg => msg.role === 'user' || msg.role === 'assistant')
    .slice(-6); // 保留最后3对问答
  
  // 将历史消息转换为API格式
  recentMessages.forEach(msg => {
    messages.push({ 
      role: msg.role, 
      content: msg.content 
    });
  });
  
  // 添加当前用户输入
  messages.push({ 
    role: 'user', 
    content: currentInput 
  });
  
  return messages;
}

/** 检测用户输入中的起名信息，提供表单填充建议 */
export function extractNamingInfoFromInput(input: string): {
  hasSurname: boolean;
  hasGender: boolean;
  hasDate: boolean;
  hasRequirements: boolean;
  suggestedTemplate?: NamingTemplateType;
} {
  const lowerInput = input.toLowerCase();
  
  const surnameKeywords = ['姓', '氏', '姓氏', '家姓', '名门'];
  const genderKeywords = ['男', '女', '男孩', '女孩', '男宝', '女宝', '性别'];
  const dateKeywords = ['出生', '生辰', '生日', '年', '月', '日', '时辰', '时间'];
  const styleKeywords = ['诗', '词', '文雅', '古典', '现代', '创意', '简单', '大气', '温柔', '阳刚'];
  
  const hasSurname = surnameKeywords.some(keyword => lowerInput.includes(keyword));
  const hasGender = genderKeywords.some(keyword => lowerInput.includes(keyword));
  const hasDate = dateKeywords.some(keyword => lowerInput.includes(keyword));
  const hasRequirements = styleKeywords.some(keyword => lowerInput.includes(keyword));
  
  let suggestedTemplate: NamingTemplateType = 'default';
  
  if (lowerInput.includes('诗') || lowerInput.includes('词') || lowerInput.includes('文雅') || lowerInput.includes('古典')) {
    suggestedTemplate = 'poeticCulture';
  } else if (lowerInput.includes('现代') || lowerInput.includes('创意') || lowerInput.includes('时尚') || lowerInput.includes('新潮')) {
    suggestedTemplate = 'modernCreative';
  } else if (lowerInput.includes('生肖') || lowerInput.includes('属相') || lowerInput.includes('龙年') || lowerInput.includes('虎年')) {
    suggestedTemplate = 'zodiacTheme';
  }
  
  return { 
    hasSurname, 
    hasGender, 
    hasDate, 
    hasRequirements,
    suggestedTemplate: hasRequirements ? suggestedTemplate : undefined
  };
}

/** 生成结构化起名请求的提示词 */
export function generateStructuredPromptFromChat(
  input: string,
  extractedInfo: ReturnType<typeof extractNamingInfoFromInput>
): string {
  const infoLines: string[] = [];
  
  if (extractedInfo.hasSurname) {
    infoLines.push('• 用户提到了姓氏信息');
  }
  if (extractedInfo.hasGender) {
    infoLines.push('• 用户提到了性别信息');
  }
  if (extractedInfo.hasDate) {
    infoLines.push('• 用户提到了出生日期信息');
  }
  if (extractedInfo.hasRequirements) {
    infoLines.push(`• 用户有特定的风格要求（推荐使用${extractedInfo.suggestedTemplate}模板）`);
  }
  
  return `用户通过对话提出了起名需求：

用户输入：${input}

对话分析：
${infoLines.length > 0 ? infoLines.join('\n') : '• 用户未提供明确的结构化信息，请通过对话进一步了解需求。'}

请根据以上信息，以专业起名大师的身份进行回应。如果信息不足，请主动询问缺少的信息（如姓氏、性别、出生日期等）。`;
}

/** 测试聊天API是否可用 */
export async function testChatApi(config: ApiConfig): Promise<{ ok: boolean; message: string }> {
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
          { role: 'user', content: '你好，请简单介绍一下你自己。' },
        ],
        max_tokens: 50,
      }),
    });

    if (response.ok) {
      return { ok: true, message: '聊天 API 连接成功' };
    }

    const errorText = await response.text();
    if (response.status === 401) {
      return { ok: false, message: 'API Key 无效或已过期，无法使用聊天功能' };
    }
    if (response.status === 403) {
      return { ok: false, message: '权限不足，聊天功能不可用' };
    }
    return { ok: false, message: `聊天 API 测试失败 (${response.status}): ${errorText}` };
  } catch (err) {
    return { ok: false, message: `聊天 API 连接失败: ${err instanceof Error ? err.message : '未知错误'}` };
  }
}