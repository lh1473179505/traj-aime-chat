import { describe, it, expect } from 'vitest';
import { getToolMessageDescription } from '../tool-message';

describe('getToolMessageDescription', () => {
  describe('TaskUpdate', () => {
    it('returns #<id> when taskId is a valid string', () => {
      expect(getToolMessageDescription('TaskUpdate', { taskId: '42' })).toBe(
        '#42',
      );
    });

    it('returns undefined when taskId is undefined', () => {
      expect(
        getToolMessageDescription('TaskUpdate', { taskId: undefined }),
      ).toBeUndefined();
    });

    it('returns undefined when taskId is null', () => {
      expect(
        getToolMessageDescription('TaskUpdate', { taskId: null }),
      ).toBeUndefined();
    });

    it('returns undefined when taskId is an empty string', () => {
      expect(
        getToolMessageDescription('TaskUpdate', { taskId: '' }),
      ).toBeUndefined();
    });

    it('returns undefined when input has no taskId property', () => {
      expect(getToolMessageDescription('TaskUpdate', {})).toBeUndefined();
    });
  });

  describe('Read', () => {
    it('returns file_path from input', () => {
      expect(
        getToolMessageDescription('Read', { file_path: '/src/index.ts' }),
      ).toBe('/src/index.ts');
    });
  });
});
