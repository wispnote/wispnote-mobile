import { isChatMessageSent } from 'enums/ChatMessageStatus';
import getUrlHost from 'helpers/getUrlHost';
import { URL_REGEX, URL_TRAILING_PUNCTUATION_REGEX } from 'helpers/chatNote/chatNote.constants';
import { TChatMessage } from 'types/chat';

import { TChatDayItem, TChatListItem, TChatMessageTextSegment } from './Chat.types';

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

function getDayKey(isoDate: string): string {
  return new Date(isoDate).toDateString();
}

function getDayKeyDaysAgo(daysAgo: number): string {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);

  return date.toDateString();
}

function getDayItem(isoDate: string): TChatDayItem {
  const key = getDayKey(isoDate);

  if (key === getDayKeyDaysAgo(0)) {
    return { type: 'day', key, labelId: 'label.today' };
  }

  if (key === getDayKeyDaysAgo(1)) {
    return { type: 'day', key, labelId: 'label.yesterday' };
  }

  return {
    type: 'day',
    key,
    label: new Date(isoDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
  };
}

export function getChatListItems(messages: TChatMessage[]): TChatListItem[] {
  const newestFirst = [...messages].reverse();

  return newestFirst.flatMap((message, index): TChatListItem[] => {
    const olderMessage = newestFirst[index + 1];
    const isOldestOfDay =
      !olderMessage || getDayKey(olderMessage.createdAt) !== getDayKey(message.createdAt);

    return [
      { type: 'message', key: message.id, message },
      ...(isOldestOfDay ? [getDayItem(message.createdAt)] : []),
    ];
  });
}

export function getTodayCount(messages: TChatMessage[]): number {
  const todayKey = getDayKeyDaysAgo(0);

  return messages.filter(
    (message) => isChatMessageSent(message.status) && getDayKey(message.createdAt) === todayKey
  ).length;
}

export function getLinkHost(url: string): string {
  return (getUrlHost(url) ?? '').replace(/^www\./i, '');
}

export function getLinkTitle(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/i, '');
}
