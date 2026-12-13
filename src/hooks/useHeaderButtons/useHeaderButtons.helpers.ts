import { NativeStackHeaderItem } from '@react-navigation/native-stack';
import { t } from 'i18next';

import { TTheme } from 'theme/theme.types';

import { HEADER_ICONS, HEADER_LABEL_FONT_SIZE } from './useHeaderButtons.constants';
import { THeaderIconButtonSpec, THeaderItemSpec } from './useHeaderButtons.types';

export function buildNativeItems(
  specs: THeaderItemSpec[],
  colors: TTheme['colors'],
  identifier: string
): NativeStackHeaderItem[] {
  return specs.map((spec): NativeStackHeaderItem => {
    if (spec.type === 'custom') {
      return {
        type: 'custom',
        element: spec.element,
        hidesSharedBackground: spec.hidesSharedBackground ?? true,
      };
    }

    const icon = spec.icon ? HEADER_ICONS[spec.icon] : undefined;

    return {
      type: 'button',
      label: t(spec.labelId ?? HEADER_ICONS[spec.icon].labelId),
      ...(spec.labelId && { labelStyle: { fontSize: HEADER_LABEL_FONT_SIZE } }),
      ...(icon && { icon: { type: 'image', source: icon.source, tinted: true } }),
      onPress: spec.onPress,
      variant: spec.variant,
      ...(spec.tintColor && { tintColor: colors[spec.tintColor] }),
      ...(spec.badge && { badge: { value: spec.badge } }),
      identifier,
      hidesSharedBackground: spec.hidesSharedBackground,
      sharesBackground: spec.sharesBackground,
      disabled: spec.disabled,
    };
  });
}

export function isSharedIconButton(spec: THeaderItemSpec): spec is THeaderIconButtonSpec {
  return spec.type === 'button' && !spec.labelId && !!spec.icon && spec.sharesBackground !== false;
}
