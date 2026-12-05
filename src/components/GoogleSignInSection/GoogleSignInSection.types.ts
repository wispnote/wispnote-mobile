import { TI18nId } from 'types/common';

export type TGoogleSignInSectionProps = {
  onPress: () => void;
  loading: boolean;
  errorMessageId?: TI18nId;
};
