import {
  parseChatMessageAttachment,
  toChatMessageAttachmentPart,
} from './chat-message-attachment-parser';

describe('chat message attachment parser', () => {
  it('extracts id, name, path, and size from an attachment marker', () => {
    expect(
      parseChatMessageAttachment(
        '<attachment id="File #1" path="/Users/noah/My File.pdf" name="My File.pdf" size="42 KB" mimeType="application/pdf">',
      ),
    ).toEqual({
      id: 'File #1',
      path: '/Users/noah/My File.pdf',
      name: 'My File.pdf',
      size: '42 KB',
      mimeType: 'application/pdf',
    });
  });

  it('returns null for non-attachment text and closing tags', () => {
    expect(parseChatMessageAttachment('regular message')).toBeNull();
    expect(parseChatMessageAttachment('</attachment>')).toBeNull();
  });

  it('maps parsed attachment data to a file UI part', () => {
    expect(
      toChatMessageAttachmentPart({
        id: 'File #2',
        path: '/tmp/screenshot.png',
        name: 'screenshot.png',
        size: '15 KB',
      }),
    ).toMatchObject({
      id: 'File #2',
      type: 'file',
      url: 'file:///tmp/screenshot.png',
      mediaType: 'application/octet-stream',
      filename: 'screenshot.png',
      name: 'screenshot.png',
      path: '/tmp/screenshot.png',
      size: '15 KB',
    });
  });

  it('resolves a Windows relative path against cwd', () => {
    const cwd = process.cwd().replace(/\\/g, '/');
    const base = cwd.startsWith('/') ? cwd : `/${cwd}`;
    const result = toChatMessageAttachmentPart({
      id: 'File #3',
      path: 'attachments\\shot.png',
      name: 'shot.png',
      size: '10 KB',
    });
    expect(result.url).toBe(
      `file://${encodeURI(base)}/attachments/shot.png`,
    );
  });

  it('converts a Windows absolute path with drive letter to a file URL', () => {
    const result = toChatMessageAttachmentPart({
      id: 'File #4',
      path: 'C:\\Users\\noah\\My File.pdf',
      name: 'My File.pdf',
      size: '1 MB',
      mimeType: 'application/pdf',
    });
    expect(result.url).toBe('file:///C:/Users/noah/My%20File.pdf');
  });
});
