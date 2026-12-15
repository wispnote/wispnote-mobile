import { TI18nId } from 'types/common';

export type TSocialSignInSectionProps = {
  isAppleAvailable: boolean;
  onApplePress: () => void;
  appleLoading: boolean;
  isGoogleAvailable: boolean;
  onGooglePress: () => void;
  googleLoading: boolean;
  errorMessageId?: TI18nId;
};

export type TAppleSignInButtonProps = {
  onPress: () => void;
  loading: boolean;
};
