function isWebUrl(url?: string): url is string {
  return !!url && /^https?:\/\//i.test(url);
}

export default isWebUrl;
