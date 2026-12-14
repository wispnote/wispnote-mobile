import { TextStyle } from 'react-native';

import { lightTheme } from './index';

export type TTheme = typeof lightTheme;

export type TThemeColorKey =
  | 'textPrimary'
  | 'textSecondary'
  | 'textTertiary'
  | 'textInverted'
  | 'textLink'
  | 'backgroundPrimary'
  | 'backgroundSecondary'
  | 'backgroundSecondaryActive'
  | 'backgroundTertiary'
  | 'backgroundElevated'
  | 'backgroundElevatedHover'
  | 'borderDivider'
  | 'borderOutline'
  | 'buttonPrimary'
  | 'buttonPrimaryHover'
  | 'buttonPrimaryOnTap'
  | 'buttonGhost'
  | 'statusPositivePrimary'
  | 'statusPositiveGhost'
  | 'statusWarningPrimary'
  | 'statusWarningGhost'
  | 'statusErrorPrimary'
  | 'statusErrorGhost'
  | 'sourceWeb'
  | 'sourcePdf'
  | 'sourceMail'
  | 'sourceApp'
  | 'sourceFile'
  | 'shadowTint'
  | 'accent'
  | 'headerHomeStart'
  | 'headerHomeEnd'
  | 'headerProfileStart'
  | 'avatarOrchid'
  | 'avatarTurquoise'
  | 'avatarSky'
  | 'avatarSpring'
  | 'avatarSunburst'
  | 'avatarFire'
  | 'avatarSand'
  | 'avatarRose'
  | 'textOnColor'
  | 'gradientShade'
  | 'brandBackground'
  | 'brandForeground'
  | 'chatBubble'
  | 'glassFallbackFill'
  | 'glassFallbackShadow'
  | 'buttonGlassForeground'
  | 'transparent';

export type TThemePrimitives = Record<TThemeColorKey, string>;

export type TThemeScheme = 'light' | 'dark';

export type TPalette = Record<TThemeScheme, TThemePrimitives> & {
  swatch: string[];
};

export type TSpacing = {
  none: number;
  xxs: number;
  xs: number;
  s: number;
  sm: number;
  m: number;
  ml: number;
  l: number;
  xl: number;
  xxl: number;
};

export type TTextVariantKeys =
  | 'titleHero'
  | 'titleSection'
  | 'titleSubsection'
  | 'textBodyBold'
  | 'textBody'
  | 'textQuote'
  | 'textBodySubBold'
  | 'textBodySub'
  | 'textBodySmallBold'
  | 'textBodySmall'
  | 'caption';

export type TTextVariants = Record<TTextVariantKeys, TextStyle> & { defaults: TextStyle };
