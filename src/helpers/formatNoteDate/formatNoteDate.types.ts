import { TFunction } from 'i18next';

export type TNoteDateStyle = 'relative' | 'relativeWithTime' | 'time';

export type TFormatNoteDateParams = {
  isoDate: string;
  t: TFunction;
  style?: TNoteDateStyle;
};
