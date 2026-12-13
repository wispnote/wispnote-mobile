import { TI18nId } from 'types/common';

export type TSegmentedControlOption<T> = {
  labelId: TI18nId;
  value: T;
};

export type TSegmentedControlProps<T = string> = {
  options: TSegmentedControlOption<T>[];
  value: T;
  onChange: (value: T) => void;
};
