import React from 'react';

import Button from 'components/core/Button';

import { THeaderGlassButtonProps } from '../useHeaderButtons.types';

function HeaderGlassButton({ labelId, tintColor, onPress, disabled }: THeaderGlassButtonProps) {
  return (
    <Button
      variant="glass"
      size="small"
      block={false}
      labelId={labelId}
      glassTintColor={tintColor}
      onPress={onPress}
      disabled={disabled}
    />
  );
}

export default HeaderGlassButton;
