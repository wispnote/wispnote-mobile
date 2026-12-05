import { TThemeColorKey } from 'theme/theme.types';

import { TTextInputGetBorderColorParams } from './TextInput.types';

export function getTextInputBorderColor({
  hasError,
  isFocused,
}: TTextInputGetBorderColorParams): TThemeColorKey {
  if (hasError) {
    return 'statusErrorPrimary';
  }

  return isFocused ? 'textSecondary' : 'borderOutline';
}
