import { TThemeColorKey } from 'theme/theme.types';
import { TI18nId } from 'types/common';

export type TCardButtonProps = {
  labelId: TI18nId;
  labelColor?: TThemeColorKey;
  onPress: () => void;
  disabled?: boolean;
  testID?: string;
};
