import { TI18nId } from 'types/common';

enum Palette {
  GRAPHITE = 'graphite',
  LINEN = 'linen',
  INK = 'ink',
}

const MAP: Record<Palette, { labelId: TI18nId }> = {
  [Palette.GRAPHITE]: {
    labelId: 'label.palette.graphite',
  },
  [Palette.LINEN]: {
    labelId: 'label.palette.linen',
  },
  [Palette.INK]: {
    labelId: 'label.palette.ink',
  },
};

export function getLabelIdByPalette(palette: Palette): TI18nId {
  return MAP[palette]?.labelId ?? 'label.palette.linen';
}

export default Palette;
