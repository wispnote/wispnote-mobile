import React, { memo } from 'react';

import CardButton from 'components/CardButton';

import { TDangerCardButtonProps } from './DangerCardButton.types';

function DangerCardButton(props: TDangerCardButtonProps) {
  return <CardButton {...props} labelColor="statusErrorPrimary" />;
}

export default memo(DangerCardButton);
