function getUrlHost(url?: string): string | undefined {
  return url?.match(/^[a-z][a-z0-9+.-]*:\/\/([^/?#]+)/i)?.[1];
}

export default getUrlHost;
