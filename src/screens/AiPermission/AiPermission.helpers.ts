import { TAiPermissionProgressState } from './AiPermission.types';

export function getProgressState(index: number, activeIndex: number): TAiPermissionProgressState {
  if (index === activeIndex) {
    return 'active';
  }

  return index < activeIndex ? 'done' : 'pending';
}
