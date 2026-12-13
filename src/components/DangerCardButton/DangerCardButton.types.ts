import { TI18nId } from 'types/common';

export type TDangerCardButtonProps = {
  labelId: TI18nId;
  onPress: () => void;
  disabled?: boolean;
  testID?: string;
};
