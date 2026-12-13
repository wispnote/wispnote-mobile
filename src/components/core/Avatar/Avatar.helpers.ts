import { AVATAR_SIZE_MAP } from './Avatar.constants';
import { TAvatarSize, TAvatarSizeProperty } from './Avatar.types';

export function getAvatarSize(size: TAvatarSize): TAvatarSizeProperty {
  return AVATAR_SIZE_MAP[size];
}
