import { TSource } from 'api/sources/sources.types';
import getUrlHost from 'helpers/getUrlHost';

import { TSourceInfoRow } from './SourceDetail.types';

function getRow(labelId: TSourceInfoRow['labelId'], value?: string): TSourceInfoRow | undefined {
  return value ? { labelId, value } : undefined;
}

export function getFileName(filePath?: string): string | undefined {
  return filePath?.split(/[\\/]/).filter(Boolean).pop();
}

export function getSourceSubtitle(source: TSource): string {
  return [source.appName, getUrlHost(source.url)].filter(Boolean).join(' · ');
}

export function getSourceInfoRows(source: TSource): TSourceInfoRow[] {
  const rows: (TSourceInfoRow | undefined)[] = [
    getRow('label.site', getUrlHost(source.url)),
    getRow('label.savedFrom', source.appName),
    getRow('label.file', getFileName(source.filePath)),
    getRow('label.pages', source.pageCount ? String(source.pageCount) : undefined),
  ];

  return rows.filter((row): row is TSourceInfoRow => !!row);
}
