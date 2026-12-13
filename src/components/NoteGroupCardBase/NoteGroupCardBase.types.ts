import { ReactNode } from 'react';

import { TBoxProps } from 'components/core/Box/Box.types';

import { TNoteGroup } from 'api/noteGroups/noteGroups.types';

export type TNoteGroupCardBaseProps = {
  noteGroup: TNoteGroup;
  onPress?: (noteGroup: TNoteGroup) => void;
  children: ReactNode;
} & TBoxProps;

export type TNoteGroupCardSize = {
  width: number;
  height: number;
};

export type TNoteGroupCardBackgroundProps = {
  noteGroupId: string;
  size: TNoteGroupCardSize;
};
