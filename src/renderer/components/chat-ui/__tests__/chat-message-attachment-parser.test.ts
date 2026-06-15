import { describe, expect, it } from 'vitest';

import {
  parseChatMessageAttachment,
  toChatMessageAttachmentPart,
} from '../chat-message-attachment-parser';

describe('parseChatMessageAttachment', () => {
  it('parses attachment without mimeType', () => {
    const text =
      '<attachment id="abc" name="file.txt" path="/tmp/file.txt" size="1024">';
    const result = parseChatMessageAttachment(text);
    expect(result).toEqual({
      id: 'abc',
      name: 'file.txt',
      path: '/tmp/file.txt',
      size: '1024',
    });
  });

  it('parses attachment with explicit mimeType', () => {
    const text =
      '<attachment id="abc" name="img.png" path="/tmp/img.png" size="2048" mimeType="image/png">';
    const result = parseChatMessageAttachment(text);
    expect(result).toEqual({
      id: 'abc',
      name: 'img.png',
      path: '/tmp/img.png',
      size: '2048',
      mimeType: 'image/png',
    });
  });

  it('toChatMessageAttachmentPart falls back to application/octet-stream when mimeType is absent', () => {
    const part = toChatMessageAttachmentPart({
      id: 'abc',
      name: 'file.txt',
      path: '/tmp/file.txt',
      size: '1024',
    });
    expect(part.mediaType).toBe('application/octet-stream');
  });

  it('toChatMessageAttachmentPart preserves explicit mimeType as mediaType', () => {
    const part = toChatMessageAttachmentPart({
      id: 'abc',
      name: 'img.png',
      path: '/tmp/img.png',
      size: '2048',
      mimeType: 'image/png',
    });
    expect(part.mediaType).toBe('image/png');
  });
});
