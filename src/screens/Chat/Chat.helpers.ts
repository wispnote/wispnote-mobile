import { URL_REGEX, URL_TRAILING_PUNCTUATION_REGEX } from 'helpers/chatNote/chatNote.constants';

import { TChatMessageTextSegment } from './Chat.types';

// "see https://a.com/x." -> [{ text: 'see ' }, { text: 'https://a.com/x', url: 'https://a.com/x' }, { text: '.' }]
export function getMessageTextSegments(message: string): TChatMessageTextSegment[] {
  const segments: TChatMessageTextSegment[] = [];
  const urlRegex = new RegExp(URL_REGEX.source, 'gi');
  let lastIndex = 0;

  for (const match of message.matchAll(urlRegex)) {
    const url = match[0].replace(URL_TRAILING_PUNCTUATION_REGEX, '');
    const start = match.index;

    if (start > lastIndex) {
      segments.push({ text: message.slice(lastIndex, start) });
    }

    segments.push({ text: url, url });
    lastIndex = start + url.length;
  }

  if (lastIndex < message.length) {
    segments.push({ text: message.slice(lastIndex) });
  }

  return segments;
}
