import { IS_IOS } from 'constants/platform';

import { TTextVariants } from './theme.types';

export const textVariants: TTextVariants = {
  defaults: { fontSize: 16, lineHeight: 24, fontWeight: '400' },
  titleHero: { fontSize: 48, lineHeight: 56, fontWeight: '600', letterSpacing: -1 },
  titleSection: { fontSize: 24, lineHeight: 32, fontWeight: '700' },
  titleSubsection: { fontSize: 20, lineHeight: 28, fontWeight: '600' },
  textBodyBold: { fontSize: 16, lineHeight: 24, fontWeight: '600' },
  textBody: { fontSize: 16, lineHeight: 24, fontWeight: '400' },
  textQuote: {
    fontSize: 18,
    lineHeight: 28,
    fontWeight: '400',
    fontFamily: IS_IOS ? 'Charter' : 'serif',
  },
  textBodySubBold: { fontSize: 14, lineHeight: 20, fontWeight: '600' },
  textBodySub: { fontSize: 14, lineHeight: 20, fontWeight: '400' },
  textBodySmallBold: { fontSize: 12, lineHeight: 16, fontWeight: '600' },
  textBodySmall: { fontSize: 12, lineHeight: 16, fontWeight: '400' },
  caption: { fontSize: 11, lineHeight: 14, fontWeight: '600' },
};
