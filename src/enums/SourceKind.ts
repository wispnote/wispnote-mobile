import { FC } from 'react';

import { File06Icon, Globe01Icon, Mail01Icon, Monitor01Icon } from 'components/Icons';

import { TI18nId } from 'types/common';
import { TIconProps } from 'types/icon';

enum SourceKind {
  WEB = 'WEB',
  PDF = 'PDF',
  FILE = 'FILE',
  MAIL = 'MAIL',
  APP = 'APP',
}

const MAP: Record<SourceKind, { icon: FC<TIconProps>; labelId: TI18nId }> = {
  [SourceKind.WEB]: {
    icon: Globe01Icon,
    labelId: 'label.sourceKind.web',
  },
  [SourceKind.PDF]: {
    icon: File06Icon,
    labelId: 'label.sourceKind.pdf',
  },
  [SourceKind.FILE]: {
    icon: File06Icon,
    labelId: 'label.sourceKind.file',
  },
  [SourceKind.MAIL]: {
    icon: Mail01Icon,
    labelId: 'label.sourceKind.mail',
  },
  [SourceKind.APP]: {
    icon: Monitor01Icon,
    labelId: 'label.sourceKind.app',
  },
};

export function getIconBySourceKind(kind?: SourceKind): FC<TIconProps> {
  return (kind && MAP[kind]?.icon) ?? File06Icon;
}

export function getLabelIdBySourceKind(kind: SourceKind): TI18nId {
  return MAP[kind]?.labelId ?? 'label.sourceKind.file';
}

export default SourceKind;
