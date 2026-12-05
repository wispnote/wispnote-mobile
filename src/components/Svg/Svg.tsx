import React from 'react';
import NativeSvg, { SvgProps } from 'react-native-svg';

function Svg({ children, ...rest }: SvgProps) {
  return <NativeSvg {...rest}>{children}</NativeSvg>;
}

export default Svg;
