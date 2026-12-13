import { createBox } from '@shopify/restyle';

import LIQUID_GLASS from 'constants/liquidGlass';
import { TTheme } from 'theme/theme.types';

import { TGlassViewProps } from './GlassView.types';
import GlassFallbackView from './views/GlassFallbackView';
import LiquidGlassView from './views/LiquidGlassView';

const GlassView = createBox<TTheme, TGlassViewProps>(
  LIQUID_GLASS.SUPPORTED ? LiquidGlassView : GlassFallbackView
);

export default GlassView;
