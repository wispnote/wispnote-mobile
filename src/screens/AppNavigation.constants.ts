import { TDashboardBackgroundGradientProps } from 'components/DashboardBackgroundGradient/DashboardBackgroundGradient.types';

import { TRootStackParams } from './AppNavigation.types';

export const AI_PERMISSION_RETRY_INTERVAL = 5000;

export const SCREEN_GRADIENTS: Partial<
  Record<keyof TRootStackParams, TDashboardBackgroundGradientProps>
> = {
  Home: { variant: 'home', size: 'half' },
  Notes: { variant: 'home', size: 'half' },
  Sources: { variant: 'home', size: 'half' },
  Groups: { variant: 'home', size: 'half' },
  Chat: { variant: 'home', size: 'half' },
  Settings: { variant: 'profile' },
  AiPermission: { variant: 'home', size: 'half' },
};
