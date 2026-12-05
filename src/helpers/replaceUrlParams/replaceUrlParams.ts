import { isEmpty, isUndefined } from 'lodash';

function replaceUrlParams(urlParam: string, paramsObject: Record<string, string | number>): string {
  let url = urlParam;

  if (isUndefined(url)) {
    return '';
  }

  if (isEmpty(paramsObject)) {
    return url;
  }

  Object.keys(paramsObject).forEach((key) => {
    url = url.replace(new RegExp(`{${key}}`, 'g'), String(paramsObject[key]));
  });

  if (/\{[a-zA-Z0-9._-]+\}/.test(url)) {
    throw new Error('Missing url params passed');
  }

  return url;
}

export default replaceUrlParams;
