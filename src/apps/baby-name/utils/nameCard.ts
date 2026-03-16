/** 名字卡片图片生成工具 */

/**
 * 使用 html2canvas 将 DOM 元素转为图片并下载
 * @param element 目标 DOM 元素
 * @param fileName 下载文件名
 */
export async function generateNameCard(
  element: HTMLElement,
  fileName: string
): Promise<void> {
  try {
    const { default: html2canvas } = await import('html2canvas');
    const canvas = await html2canvas(element, {
      backgroundColor: '#FFFAF0',
      scale: 2,
      useCORS: true,
      logging: false,
    });

    const link = document.createElement('a');
    link.download = `${fileName}.png`;
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error) {
    console.error('名字卡片生成失败:', error);
    throw new Error('卡片生成失败，请稍后重试');
  }
}
