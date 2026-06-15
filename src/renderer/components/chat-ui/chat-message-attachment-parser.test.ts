import path from 'path';
import {
  parseChatMessageAttachment,
  toChatMessageAttachmentPart,
} from './chat-message-attachment-parser';

describe('chat message attachment parser', () => {
  it('extracts id, name, path, and size from an attachment marker', () => {
    expect(
      parseChatMessageAttachment(
        '<attachment id="File #1" path="/Users/noah/My File.pdf" name="My File.pdf" size="42 KB">',
      ),
    ).toEqual({
      id: 'File #1',
      path: '/Users/noah/My File.pdf',
      name: 'My File.pdf',
      size: '42 KB',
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

  it('resolves Windows relative path attachment to an absolute file URL', () => {
    const result = toChatMessageAttachmentPart({
      id: 'Shot #1',
      path: 'attachments\\shot.png',
      name: 'shot.png',
      size: '10 KB',
      mimeType: 'image/png',
    });

    const expectedUrl =
      process.platform === 'win32'
        ? `file://${encodeURI(path.resolve('attachments\\shot.png').replace(/\\/g, '/'))}`
        : `file://${encodeURI(path.resolve('attachments/shot.png'))}`;

    expect(result).toMatchObject({
      type: 'file',
      url: expectedUrl,
      mediaType: 'image/png',
      filename: 'shot.png',
    });
  });

  it('converts Windows absolute path attachment to a file URL', () => {
    const result = toChatMessageAttachmentPart({
      id: 'Doc #1',
      path: 'C:\\Users\\noah\\My File.pdf',
      name: 'My File.pdf',
      size: '1 MB',
      mimeType: 'application/pdf',
    });

    const expectedUrl =
      process.platform === 'win32'
        ? 'file://C:/Users/noah/My%20File.pdf'
        : 'file:///C:/Users/noah/My%20File.pdf';

    expect(result).toMatchObject({
      type: 'file',
      url: expectedUrl,
      mediaType: 'application/pdf',
      filename: 'My File.pdf',
    });
  });
});
