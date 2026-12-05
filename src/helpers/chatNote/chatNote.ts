import { Platform } from 'react-native';

import { TCreateNoteRequestParams } from 'api/notes/notes.types';
import NoteKind from 'enums/NoteKind';
import SourceKind from 'enums/SourceKind';

import {
  CHAT_SOURCE_APP_NAME,
  CHAT_SOURCE_BUNDLE_ID,
  CHAT_SOURCE_DOCUMENT_ID,
  CHAT_SOURCE_TITLE,
  URL_REGEX,
  URL_TRAILING_PUNCTUATION_REGEX,
} from './chatNote.constants';
import { TBuildCreateNoteParams, TSplitTextAndUrl } from './chatNote.types';

// "look at this https://x.com/a/status/1." -> { url: 'https://x.com/a/status/1', text: 'look at this' }
export function splitTextAndUrl(message: string): TSplitTextAndUrl {
  const match = message.match(URL_REGEX);

  if (!match) {
    return { text: message.trim() };
  }

  const url = match[0].replace(URL_TRAILING_PUNCTUATION_REGEX, '');
  const text = message.replace(url, ' ').replace(/\s+/g, ' ').trim();

  return { url, text };
}

// A message with a link becomes a note on that page, so it lands on the same source as desktop
// captures of the page. A message without one goes to a single "WispNote chat" source, because the
// backend needs every note to have a source.
export function buildCreateNoteParams({
  text: message,
  origin,
}: TBuildCreateNoteParams): TCreateNoteRequestParams {
  const { url, text } = splitTextAndUrl(message);

  return {
    source: url
      ? { kind: SourceKind.WEB, url }
      : {
          kind: SourceKind.APP,
          bundleId: CHAT_SOURCE_BUNDLE_ID,
          documentId: CHAT_SOURCE_DOCUMENT_ID,
          appName: CHAT_SOURCE_APP_NAME,
          title: CHAT_SOURCE_TITLE,
        },
    kind: NoteKind.NOTE,
    userNote: text,
    location: { platform: Platform.OS, origin },
    rawCapture: { text: message, origin },
  };
}
