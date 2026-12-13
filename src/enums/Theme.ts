import { TI18nId } from 'types/common';

enum Theme {
  LIGHT = 'light',
  DARK = 'dark',
  SYSTEM = 'system',
}

const MAP: Record<Theme, { labelId: TI18nId }> = {
  [Theme.LIGHT]: {
    labelId: 'label.light',
  },
  [Theme.DARK]: {
    labelId: 'label.dark',
  },
  [Theme.SYSTEM]: {
    labelId: 'label.system',
  },
};

export function getLabelIdByTheme(theme: Theme): TI18nId {
  return MAP[theme]?.labelId ?? 'label.system';
}

export function getStatusBarStyleByTheme(theme?: Theme) {
  return theme === Theme.DARK ? 'light' : 'dark';
}

export function getBlurViewTintByTheme(theme?: Theme) {
  return theme === Theme.DARK ? 'dark' : 'light';
}

export function getHeaderBlurStyleByTheme(theme?: Theme) {
  return theme === Theme.DARK ? 'systemUltraThinMaterialDark' : 'systemUltraThinMaterialLight';
}

export function isTheme(value: unknown): value is Theme {
  return Object.values(Theme).includes(value as Theme);
}

export default Theme;
