import { describe, it, expect } from 'vitest';
import { countTokens } from '../tokenCounter';
import type { ModelMessage } from 'ai';

describe('countTokens – tool-result output variants', () => {
  it('counts tokens for tool-result with json object output', () => {
    const message: ModelMessage = {
      role: 'assistant',
      content: [
        {
          type: 'tool-result',
          toolCallId: 'call_1',
          toolName: 'search',
          output: { type: 'json', value: { results: [1, 2, 3], query: 'test' } },
        } as any,
      ],
    };

    const tokens = countTokens(message);
    // Must be > 0 — previously this returned only the role overhead
    expect(tokens).toBeGreaterThan(0);

    // Compare against a bare message with no output to prove the JSON is counted
    const empty: ModelMessage = {
      role: 'assistant',
      content: [
        {
          type: 'tool-result',
          toolCallId: 'call_1',
          toolName: 'search',
          output: undefined,
        } as any,
      ],
    };
    expect(tokens).toBeGreaterThan(countTokens(empty));
  });

  it('counts tokens for tool-result with text object output', () => {
    const message: ModelMessage = {
      role: 'assistant',
      content: [
        {
          type: 'tool-result',
          toolCallId: 'call_2',
          toolName: 'readFile',
          output: { type: 'text', text: 'Hello world from the file!' },
        } as any,
      ],
    };

    const tokens = countTokens(message);
    expect(tokens).toBeGreaterThan(0);

    // The text content should contribute real tokens
    const empty: ModelMessage = {
      role: 'assistant',
      content: [
        {
          type: 'tool-result',
          toolCallId: 'call_2',
          toolName: 'readFile',
          output: undefined,
        } as any,
      ],
    };
    expect(tokens).toBeGreaterThan(countTokens(empty));
  });

  it('counts tokens for tool-result with plain string output', () => {
    const message: ModelMessage = {
      role: 'assistant',
      content: [
        {
          type: 'tool-result',
          toolCallId: 'call_3',
          toolName: 'echo',
          output: 'some plain string result',
        } as any,
      ],
    };

    const tokens = countTokens(message);
    expect(tokens).toBeGreaterThan(0);
  });

  it('returns 0 for a message with an empty content array', () => {
    const message: ModelMessage = {
      role: 'assistant',
      content: [],
    };

    expect(countTokens(message)).toBe(0);
  });
});
