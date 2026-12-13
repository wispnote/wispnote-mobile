import { FC } from 'react';

import { File06Icon, Globe01Icon, Mail01Icon, Monitor01Icon } from 'components/Icons';

import { TIconProps } from 'types/icon';

enum SourceKind {
  WEB = 'WEB',
  PDF = 'PDF',
  FILE = 'FILE',
  MAIL = 'MAIL',
  APP = 'APP',
}

const MAP: Record<SourceKind, { icon: FC<TIconProps> }> = {
  [SourceKind.WEB]: {
    icon: Globe01Icon,
  },
  [SourceKind.PDF]: {
    icon: File06Icon,
  },
  [SourceKind.FILE]: {
    icon: File06Icon,
  },
  [SourceKind.MAIL]: {
    icon: Mail01Icon,
  },
  [SourceKind.APP]: {
    icon: Monitor01Icon,
  },
};

export function getIconBySourceKind(kind?: SourceKind): FC<TIconProps> {
  return (kind && MAP[kind]?.icon) ?? File06Icon;
}

export default SourceKind;
