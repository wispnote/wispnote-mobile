import { SHARE_PARAM_SUBJECT, SHARE_PARAM_TEXT, SHARE_URL_PREFIX } from './sharedContent.constants';
import { TSharedContent } from './sharedContent.types';

function parseQuery(query: string): Record<string, string> {
  return query.split('&').reduce<Record<string, string>>((params, pair) => {
    const separatorIndex = pair.indexOf('=');

    if (separatorIndex < 0) {
      return params;
    }

    try {
      const name = decodeURIComponent(pair.slice(0, separatorIndex));
      const value = decodeURIComponent(pair.slice(separatorIndex + 1).replace(/\+/g, ' '));

      return { ...params, [name]: value };
    } catch {
      return params;
    }
  }, {});
}

// wispnote://share?text=...&subject=... -> { text, subject }. Any other URL -> undefined.
export function parseSharedContentUrl(url?: string | null): TSharedContent | undefined {
  if (!url || !url.startsWith(SHARE_URL_PREFIX)) {
    return undefined;
  }

  const queryIndex = url.indexOf('?');
  const params = queryIndex < 0 ? {} : parseQuery(url.slice(queryIndex + 1));
  const text = params[SHARE_PARAM_TEXT]?.trim();

  if (!text) {
    return undefined;
  }

  return { text, subject: params[SHARE_PARAM_SUBJECT]?.trim() || undefined };
}

// Browsers send the page title as the subject and the link as the text. Put the title first so it
// reads like a message; skip it when the text already contains it.
export function toChatDraft({ text, subject }: TSharedContent): string {
  if (!subject || text.includes(subject)) {
    return text;
  }

  return `${subject}\n${text}`;
}
