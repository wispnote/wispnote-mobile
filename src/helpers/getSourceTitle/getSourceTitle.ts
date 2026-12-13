import { TSource } from 'api/sources/sources.types';

function getSourceTitle(source: TSource): string {
  return source.title || source.url || source.filePath || source.appName || '';
}

export default getSourceTitle;
