import { describe, expect, it } from 'vitest';
import { truncateText } from '../common';

describe('truncateText', () => {
  const separator = '\n...[truncated]...\n';

  it('should return original text when text length <= maxLength', () => {
    const text = 'a'.repeat(50);
    const result = truncateText(text, 1000);
    expect(result).toBe(text);
  });

  it('should truncate with maxLength=500', () => {
    const text = 'a'.repeat(1000);
    const result = truncateText(text, 500);

    expect(result).toContain(separator);
    const [front, back] = result.split(separator);
    expect(front.length).toBeGreaterThan(0);
    expect(back.length).toBeGreaterThan(0);
    expect(front.length).toBe(back.length);
  });

  it('should truncate with small maxLength=80 without producing empty segments', () => {
    const text = 'a'.repeat(200);
    const result = truncateText(text, 80);

    expect(result).toContain(separator);
    const [front, back] = result.split(separator);
    expect(front.length).toBeGreaterThan(0);
    expect(back.length).toBeGreaterThan(0);
  });
});
