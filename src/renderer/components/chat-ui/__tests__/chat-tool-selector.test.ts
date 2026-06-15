import { describe, expect, it } from 'vitest';
import {
  groupSkillsByRepo,
  normalizeRepoUrl,
  SkillToolGroup,
} from '../chat-tool-selector';
import { Tool, ToolType } from '@/types/tool';

const makeTool = (id: string, repo?: string): Tool => ({
  id,
  name: id,
  description: '',
  isActive: true,
  isToolkit: false,
  type: ToolType.SKILL,
  repo,
});

describe('normalizeRepoUrl', () => {
  it('strips trailing slashes', () => {
    expect(normalizeRepoUrl('https://github.com/org/repo/')).toBe(
      'https://github.com/org/repo',
    );
  });

  it('strips .git suffix', () => {
    expect(normalizeRepoUrl('https://github.com/org/repo.git')).toBe(
      'https://github.com/org/repo',
    );
  });

  it('strips trailing slash before .git check', () => {
    expect(normalizeRepoUrl('https://github.com/org/repo.git/')).toBe(
      'https://github.com/org/repo',
    );
  });

  it('returns clean URL unchanged', () => {
    expect(normalizeRepoUrl('https://github.com/org/repo')).toBe(
      'https://github.com/org/repo',
    );
  });
});

describe('groupSkillsByRepo', () => {
  it('merges skills whose repos differ only by trailing slash', () => {
    const skills: Tool[] = [
      makeTool('a', 'https://github.com/org/repo'),
      makeTool('b', 'https://github.com/org/repo/'),
    ];

    const result = groupSkillsByRepo(skills);

    expect(result).toHaveLength(1);
    const group = result[0] as SkillToolGroup;
    expect(group.skills).toHaveLength(2);
    expect(group.name).toBe('org/repo');
  });

  it('merges skills whose repos differ only by .git suffix', () => {
    const skills: Tool[] = [
      makeTool('a', 'https://github.com/org/repo'),
      makeTool('b', 'https://github.com/org/repo.git'),
    ];

    const result = groupSkillsByRepo(skills);

    expect(result).toHaveLength(1);
    const group = result[0] as SkillToolGroup;
    expect(group.skills).toHaveLength(2);
    expect(group.name).toBe('org/repo');
  });

  it('merges skills with trailing slash and .git combined', () => {
    const skills: Tool[] = [
      makeTool('a', 'https://github.com/org/repo/'),
      makeTool('b', 'https://github.com/org/repo.git'),
      makeTool('c', 'https://github.com/org/repo'),
    ];

    const result = groupSkillsByRepo(skills);

    expect(result).toHaveLength(1);
    const group = result[0] as SkillToolGroup;
    expect(group.skills).toHaveLength(3);
    expect(group.name).toBe('org/repo');
  });

  it('keeps skills without repo as individual items', () => {
    const skills: Tool[] = [
      makeTool('a', undefined),
      makeTool('b', 'https://github.com/org/repo'),
    ];

    const result = groupSkillsByRepo(skills);

    expect(result).toHaveLength(2);
    expect('skills' in result[0]).toBe(false);
    expect('skills' in result[1]).toBe(true);
  });

  it('keeps different repos as separate groups', () => {
    const skills: Tool[] = [
      makeTool('a', 'https://github.com/org/repo-a'),
      makeTool('b', 'https://github.com/org/repo-b'),
    ];

    const result = groupSkillsByRepo(skills);

    expect(result).toHaveLength(2);
    expect((result[0] as SkillToolGroup).name).toBe('org/repo-a');
    expect((result[1] as SkillToolGroup).name).toBe('org/repo-b');
  });
});
