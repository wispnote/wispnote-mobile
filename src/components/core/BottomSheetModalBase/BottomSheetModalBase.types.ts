import { ReactNode, Ref } from 'react';
import { BottomSheetModal, BottomSheetModalProps } from '@gorhom/bottom-sheet';

export type TBottomSheetModalRef = BottomSheetModal;

export type TBottomSheetModalBaseProps = {
  ref?: Ref<TBottomSheetModalRef>;
  backdropClosable?: boolean;
  children?: ReactNode;
} & Omit<BottomSheetModalProps, 'children' | 'ref'>;
