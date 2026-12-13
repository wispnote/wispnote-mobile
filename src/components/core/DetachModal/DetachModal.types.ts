import {
  TBottomSheetModalBaseProps,
  TBottomSheetModalRef,
} from 'components/core/BottomSheetModalBase/BottomSheetModalBase.types';

import { TSpacing } from 'theme/theme.types';

export type TDetachModalProps = {
  contentPadding?: keyof TSpacing;
} & Pick<TBottomSheetModalBaseProps, 'ref' | 'children' | 'onDismiss' | 'backdropClosable'>;

export type TDetachModalRef = TBottomSheetModalRef;
