import { HEX_COLOR } from './withColorAlpha.constants';

function withColorAlpha(hex: string, alpha: number): string {
  if (!HEX_COLOR.test(hex)) {
    return hex;
  }

  const value = hex.replace('#', '');
  const r = parseInt(value.substring(0, 2), 16);
  const g = parseInt(value.substring(2, 4), 16);
  const b = parseInt(value.substring(4, 6), 16);

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default withColorAlpha;
