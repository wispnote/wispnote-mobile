import { SwitchProps } from 'react-native';

export type TSwitchButtonProps = Omit<
  SwitchProps,
  'trackColor' | 'thumbColor' | 'ios_backgroundColor'
>;
