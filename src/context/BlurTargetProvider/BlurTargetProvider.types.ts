import { ComponentRef, RefObject } from 'react';
import { View } from 'react-native';

export type TBlurTargetView = ComponentRef<typeof View>;

export type TBlurTargetRef = RefObject<TBlurTargetView | null>;

export type TBlurTargetState = {
  blurTargetRef?: TBlurTargetRef;
};

export type TBlurTargetContext = {
  blurTargetState: TBlurTargetState;
};
