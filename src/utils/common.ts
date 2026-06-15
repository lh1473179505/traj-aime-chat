export const truncateText = (
  text: string,
  maxLength: number = 1000,
): string => {
  if (text.length <= maxLength) {
    return text; // 如果原文本小于最大长度，则直接返回
  }

  // 省略标记的实际长度，确保 halfLength 始终 ≥ 1，避免小上限时 slice 出空串
  const TRUNCATION_MARKER = '\n...[truncated]...\n';
  const halfLength = Math.max(
    1,
    Math.floor((maxLength - TRUNCATION_MARKER.length) / 2),
  );

  // 获取前后字符和省略的部分
  const front = text.slice(0, halfLength);
  const back = text.slice(-halfLength);

  return `${front}${TRUNCATION_MARKER}${back}`;
};
