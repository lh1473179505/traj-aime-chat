import { describe, it, expect } from 'vitest';
import { truncateText } from '../common';

describe('truncateText', () => {
  it('truncates correctly when maxLength is 80 (small upper limit)', () => {
    // 构造一段远超 80 字符的文本
    const text = 'A'.repeat(200);
    const result = truncateText(text, 80);

    // 必须包含省略标记
    expect(result).toContain('...[truncated]...');
    // 结果总长度不超过 maxLength
    expect(result.length).toBeLessThanOrEqual(80);
    // 前后段均非空（不能出现空白面板）
    const parts = result.split('\n...[truncated]...\n');
    expect(parts).toHaveLength(2);
    expect(parts[0].length).toBeGreaterThan(0);
    expect(parts[1].length).toBeGreaterThan(0);
  });

  it('truncates correctly when maxLength is 500 (typical Bash limit)', () => {
    const text = 'B'.repeat(2000);
    const result = truncateText(text, 500);

    expect(result).toContain('...[truncated]...');
    expect(result.length).toBeLessThanOrEqual(500);

    const parts = result.split('\n...[truncated]...\n');
    expect(parts).toHaveLength(2);
    expect(parts[0].length).toBeGreaterThan(0);
    expect(parts[1].length).toBeGreaterThan(0);
  });

  it('returns original text when it is shorter than maxLength (50 chars, default limit)', () => {
    const text = 'C'.repeat(50);
    const result = truncateText(text); // default maxLength = 1000

    // 短文本应原样返回，不含省略标记
    expect(result).toBe(text);
    expect(result).not.toContain('...[truncated]...');
  });
});
