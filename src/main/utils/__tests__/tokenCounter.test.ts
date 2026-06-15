import { describe, it, expect } from 'vitest';
import { countTokens } from '../tokenCounter';

describe('countTokens', () => {
  it('counts tokens for tool-result with json object output', () => {
    const message = {
      role: 'assistant' as const,
      content: [
        {
          type: 'tool-result' as const,
          toolCallId: 'call-1',
          toolName: 'search',
          output: { type: 'json', value: '{"results":[1,2,3]}' },
        },
      ],
    };

    const tokens = countTokens(message as any);
    // The JSON.stringify of the output object should be counted
    const outputJson = JSON.stringify({ type: 'json', value: '{"results":[1,2,3]}' });
    expect(tokens).toBeGreaterThan(0);
    // Should be larger than just the role tokens (object output is now counted)
    const roleOnlyTokens = countTokens({ role: 'assistant', content: [] } as any);
    expect(tokens).toBeGreaterThan(roleOnlyTokens);
  });

  it('counts tokens for tool-result with text object output', () => {
    const message = {
      role: 'assistant' as const,
      content: [
        {
          type: 'tool-result' as const,
          toolCallId: 'call-2',
          toolName: 'read',
          output: { type: 'text', text: 'Hello, this is a text result.' },
        },
      ],
    };

    const tokens = countTokens(message as any);
    expect(tokens).toBeGreaterThan(0);
    // Text output should contribute tokens
    const roleOnlyTokens = countTokens({ role: 'assistant', content: [] } as any);
    expect(tokens).toBeGreaterThan(roleOnlyTokens);
  });

  it('returns a minimal token count for empty content array', () => {
    const message = {
      role: 'assistant' as const,
      content: [] as any[],
    };

    const tokens = countTokens(message as any);
    // Empty content array: only the role string is encoded, no overhead added
    // This should be a very small number (just the role token)
    const roleTokens = countTokens('assistant');
    expect(tokens).toBe(roleTokens);
  });

  it('counts json object output higher than text-only role', () => {
    // Ensures the JSON object is actually contributing tokens, not silently skipped
    const withJsonOutput = {
      role: 'assistant' as const,
      content: [
        {
          type: 'tool-result' as const,
          toolCallId: 'call-3',
          toolName: 'api',
          output: {
            type: 'json',
            value: { users: [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }] },
          },
        },
      ],
    };

    const withStringOutput = {
      role: 'assistant' as const,
      content: [
        {
          type: 'tool-result' as const,
          toolCallId: 'call-4',
          toolName: 'api',
          output: 'short',
        },
      ],
    };

    const jsonTokens = countTokens(withJsonOutput as any);
    const stringTokens = countTokens(withStringOutput as any);

    // JSON object output should produce more tokens than the short string
    expect(jsonTokens).toBeGreaterThan(stringTokens);
  });
});
