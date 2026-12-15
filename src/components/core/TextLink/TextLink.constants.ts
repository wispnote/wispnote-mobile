import { TTextLinkSizeMap, TTextLinkVariantMap } from './TextLink.types';

export const TEXT_LINK_HIT_SLOP = 8;
export const TEXT_LINK_PRESSED_OPACITY = 0.6;

export const TEXT_LINK_VARIANT_MAP: TTextLinkVariantMap = {
  default: 'textLink',
  natural: 'textPrimary',
  danger: 'statusErrorPrimary',
};

export const TEXT_LINK_SIZE_MAP: TTextLinkSizeMap = {
  small: {
    minHeight: 16,
    iconSize: 16,
    textVariant: 'textBodySmallBold',
  },
  medium: {
    minHeight: 32,
    iconSize: 20,
    textVariant: 'textBodySubBold',
  },
  large: {
    minHeight: 48,
    iconSize: 24,
    textVariant: 'textBodyBold',
  },
};
