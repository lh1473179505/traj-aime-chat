export const truncateText = (
  text: string,
  maxLength: number = 1000,
): string => {
  if (text.length <= maxLength) {
    return text; // 如果原文本小于最大长度，则直接返回
  }

  const separator = '\n...[truncated]...\n';
  // 计算前后部分的字符数，确保 halfLength 至少为 1
  const halfLength = Math.max(1, Math.floor((maxLength - separator.length) / 2));

  // 获取前后字符和省略的部分
  const front = text.slice(0, halfLength);
  const back = text.slice(-halfLength);

  return `${front}${separator}${back}`;
};
