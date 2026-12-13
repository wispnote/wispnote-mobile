import { TSource } from 'api/sources/sources.types';

import { TSourceInfoRow } from './SourceDetail.types';

function getRow(labelId: TSourceInfoRow['labelId'], value?: string): TSourceInfoRow | undefined {
  return value ? { labelId, value } : undefined;
}

export function isWebUrl(url?: string): url is string {
  return !!url && /^https?:\/\//i.test(url);
}

export function getSourceHost(url?: string): string | undefined {
  return url?.match(/^[a-z][a-z0-9+.-]*:\/\/([^/?#]+)/i)?.[1];
}

export function getFileName(filePath?: string): string | undefined {
  return filePath?.split(/[\\/]/).filter(Boolean).pop();
}

export function getSourceSubtitle(source: TSource): string {
  return [source.appName, getSourceHost(source.url)].filter(Boolean).join(' · ');
}

export function getSourceInfoRows(source: TSource): TSourceInfoRow[] {
  const rows: (TSourceInfoRow | undefined)[] = [
    getRow('label.site', getSourceHost(source.url)),
    getRow('label.savedFrom', source.appName),
    getRow('label.file', getFileName(source.filePath)),
    getRow('label.pages', source.pageCount ? String(source.pageCount) : undefined),
  ];

  return rows.filter((row): row is TSourceInfoRow => !!row);
}
