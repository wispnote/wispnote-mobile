import React from 'react';

import Text from 'components/core/Text';

import { TSettingsSectionTitleProps } from '../Settings.types';

function SettingsSectionTitle({ titleId }: TSettingsSectionTitleProps) {
  return <Text textId={titleId} variant="textBodySmall" color="textTertiary" px="xs" />;
}

export default SettingsSectionTitle;
