import { FC } from 'react';

import { TSource } from 'api/sources/sources.types';
import { TI18nId } from 'types/common';
import { TIconProps } from 'types/icon';

export type TUseSourceDetailParams = {
  sourceId: string;
};

export type TUseSourceLinkActionsParams = {
  url?: string;
};

export type TSourceInfoRow = {
  labelId: TI18nId;
  value: string;
};

export type TSourceDetailHeroProps = {
  source: TSource;
};

export type TSourceDetailActionsProps = {
  isCopied: boolean;
  onOpenPress: () => void;
  onCopyPress: () => void;
};

export type TSourceDetailActionButtonProps = {
  icon: FC<TIconProps>;
  labelId: TI18nId;
  onPress: () => void;
  testID: string;
};

export type TSourceDetailStatsProps = {
  source: TSource;
};

export type TSourceDetailInfoProps = {
  rows: TSourceInfoRow[];
};
