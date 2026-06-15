import { describe, it, expect } from 'vitest';
import { getToolMessageDescription } from '../tool-message';

describe('getToolMessageDescription - TaskUpdate', () => {
  it('returns undefined when taskId is missing', () => {
    expect(getToolMessageDescription('TaskUpdate', {})).toBeUndefined();
  });

  it('returns undefined when taskId is null', () => {
    expect(getToolMessageDescription('TaskUpdate', { taskId: null })).toBeUndefined();
  });

  it('returns undefined when taskId is empty string', () => {
    expect(getToolMessageDescription('TaskUpdate', { taskId: '' })).toBeUndefined();
  });

  it('returns #<id> when taskId is valid', () => {
    expect(getToolMessageDescription('TaskUpdate', { taskId: 42 })).toBe('#42');
    expect(getToolMessageDescription('TaskUpdate', { taskId: '7' })).toBe('#7');
  });
});

describe('getToolMessageDescription - other cases unchanged', () => {
  it('Read returns file_path', () => {
    expect(getToolMessageDescription('Read', { file_path: '/a/b.ts' })).toBe('/a/b.ts');
  });

  it('TodoWrite returns todo count', () => {
    expect(getToolMessageDescription('TodoWrite', { todos: [1, 2] })).toBe('2 todo');
  });
});
