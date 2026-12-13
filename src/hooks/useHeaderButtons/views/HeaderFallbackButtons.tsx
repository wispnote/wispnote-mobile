import React, { Fragment } from 'react';
import { useTranslation } from 'react-i18next';

import Box from 'components/core/Box';
import IconButton from 'components/core/IconButton';
import IconButtonGroup from 'components/core/IconButtonGroup';

import { HEADER_ICON_BUTTON_SIZE, HEADER_ICONS } from '../useHeaderButtons.constants';
import { isSharedIconButton } from '../useHeaderButtons.helpers';
import { THeaderFallbackButtonsProps, THeaderItemSpec } from '../useHeaderButtons.types';
import HeaderGlassButton from './HeaderGlassButton';

function HeaderFallbackButtons({ specs }: THeaderFallbackButtonsProps) {
  const { t } = useTranslation();

  function renderItem(spec: THeaderItemSpec, index: number) {
    if (spec.type === 'custom') {
      return <Fragment key={`custom-${index}`}>{spec.element}</Fragment>;
    }

    if (spec.labelId) {
      return (
        <HeaderGlassButton
          key={`button-${index}`}
          labelId={spec.labelId}
          tintColor={spec.tintColor}
          onPress={spec.onPress}
          disabled={spec.disabled}
        />
      );
    }

    const headerIcon = HEADER_ICONS[spec.icon];

    return (
      <IconButton
        key={`icon-${index}`}
        variant="glass"
        size={HEADER_ICON_BUTTON_SIZE}
        icon={headerIcon.SVGIcon}
        glassTintColor={spec.tintColor}
        onPress={spec.onPress}
        accessibilityLabel={t(headerIcon.labelId)}
        testID={headerIcon.testID}
        disabled={spec.disabled}
      />
    );
  }

  const sharedIconButtons = specs.filter(isSharedIconButton);
  const shouldRenderGroup = specs.length > 1 && sharedIconButtons.length === specs.length;

  if (shouldRenderGroup) {
    return (
      <IconButtonGroup
        size={HEADER_ICON_BUTTON_SIZE}
        buttons={sharedIconButtons.map((spec) => ({
          icon: HEADER_ICONS[spec.icon].SVGIcon,
          onPress: spec.onPress,
          accessibilityLabel: t(HEADER_ICONS[spec.icon].labelId),
          testID: HEADER_ICONS[spec.icon].testID,
        }))}
      />
    );
  }

  return (
    <Box flexDirection="row" alignItems="center" gap="s">
      {specs.map(renderItem)}
    </Box>
  );
}

export default HeaderFallbackButtons;
