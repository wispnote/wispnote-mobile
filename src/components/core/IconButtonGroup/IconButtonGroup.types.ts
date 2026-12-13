import { TIconButtonProps, TIconButtonSize } from 'components/core/IconButton/IconButton.types';

export type TIconButtonGroupProps = {
  buttons: Pick<TIconButtonProps, 'icon' | 'onPress' | 'accessibilityLabel' | 'testID'>[];
  size?: TIconButtonSize;
};
