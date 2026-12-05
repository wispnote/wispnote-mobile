import { TRootStackParams } from 'screens/AppNavigation.types';

export type { TRootStackParams };

declare global {
  namespace ReactNavigation {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface RootParamList extends TRootStackParams {}
  }
}
