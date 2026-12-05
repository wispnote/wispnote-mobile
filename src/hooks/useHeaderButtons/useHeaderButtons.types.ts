import { FC, ReactElement } from 'react';

import { TIconProps } from 'types/icon';

export type THeaderButtonSpec =
  | { type: 'button'; icon: FC<TIconProps>; onPress: () => void; accessibilityLabel: string }
  | { type: 'custom'; element: ReactElement };

export type THeaderButtonsProps = {
  specs: THeaderButtonSpec[];
};
