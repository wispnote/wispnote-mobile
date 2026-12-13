import { getAvatarSize } from 'components/core/Avatar/Avatar.helpers';
import { TAvatarSize } from 'components/core/Avatar/Avatar.types';

export const PROFILE_AVATAR_SIZE: TAvatarSize = 'smallMedium';
export const PROFILE_AVATAR_BORDER_RADIUS = getAvatarSize(PROFILE_AVATAR_SIZE).borderRadius;

export const HEADER_BLUR_INTENSITY = 10;
