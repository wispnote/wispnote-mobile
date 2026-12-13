import { TGlassFallbackStates } from './GlassView.types';

export const GLASS_FALLBACK_OPACITY_STATE_MAP: Record<TGlassFallbackStates, number> = {
  default: 1,
  onTap: 0.6,
};

export const GLASS_FALLBACK_PRESS_SCALE = 1.02;

export const GLASS_FALLBACK_SPRING_CONFIG = {
  damping: 15,
  stiffness: 400,
  mass: 0.5,
};

export const GLASS_FALLBACK_COLOR_DURATION = 200;

export const GLASS_FALLBACK_SHADOW = {
  shadowOffset: { width: 0, height: 8 },
  shadowOpacity: 0.12,
  shadowRadius: 40,
};
