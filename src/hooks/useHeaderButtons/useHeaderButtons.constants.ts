import { TIconButtonSize } from 'components/core/IconButton/IconButton.types';
import { ArrowLeftIcon, PlusIcon, SearchMdIcon } from 'components/Icons';

import IMAGES from 'constants/images';

import { THeaderIcon } from './useHeaderButtons.types';

export const HEADER_ICONS = {
  backIcon: {
    source: IMAGES.arrowLeftIcon,
    SVGIcon: ArrowLeftIcon,
    labelId: 'label.back',
    testID: 'backButton',
  },
  searchMdIcon: {
    source: IMAGES.searchMdIcon,
    SVGIcon: SearchMdIcon,
    labelId: 'label.search',
    testID: 'searchButton',
  },
  plusIcon: {
    source: IMAGES.plusIcon,
    SVGIcon: PlusIcon,
    labelId: 'label.add',
    testID: 'addButton',
  },
} satisfies Record<string, THeaderIcon>;

export type THeaderIconKey = keyof typeof HEADER_ICONS;

export const HEADER_ICON_BUTTON_SIZE: TIconButtonSize = 'medium';

export const HEADER_LABEL_FONT_SIZE = 14;

export const HEADER_LEFT_ITEMS_IDENTIFIER = 'headerLeftButtons';
export const HEADER_RIGHT_ITEMS_IDENTIFIER = 'headerRightButtons';
