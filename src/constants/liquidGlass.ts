import { isGlassEffectAPIAvailable, isLiquidGlassAvailable } from 'expo-glass-effect';

import { IS_IOS } from './platform';

const LIQUID_GLASS = {
  SUPPORTED: IS_IOS && isLiquidGlassAvailable() && isGlassEffectAPIAvailable(),
};

export default LIQUID_GLASS;
