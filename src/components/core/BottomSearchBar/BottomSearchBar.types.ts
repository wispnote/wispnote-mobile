import { ComponentRef, FC, RefObject } from 'react';
import { TextInput } from 'react-native';

import { TI18nId } from 'types/common';
import { TIconProps } from 'types/icon';

export type TBottomSearchBarLeftButton = {
  icon: FC<TIconProps>;
  onPress: () => void;
  isActive?: boolean;
  disabled?: boolean;
  accessibilityLabelId: TI18nId;
};

export type TBottomSearchBarInputRef = ComponentRef<typeof TextInput>;

export type TBottomSearchBarProps = {
  placeholderId: TI18nId;
  onSearch: (text: string) => void;
  onClear: () => void;
  leftButton?: TBottomSearchBarLeftButton;
  bottomOffset?: number;
  keyboardOffset?: number;
};

export type TBottomSearchBarTextInputProps = {
  value: string;
  onChangeText: (text: string) => void;
  inputRef: RefObject<TBottomSearchBarInputRef | null>;
} & Pick<TBottomSearchBarProps, 'placeholderId'>;
