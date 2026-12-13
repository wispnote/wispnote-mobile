import AVATAR_COLORS from 'constants/avatarColors';
import stringToHash from 'helpers/stringToHash';
import { TThemeColorKey } from 'theme/theme.types';

function getAvatarColorKeyByHash(str: string): TThemeColorKey {
  return AVATAR_COLORS[Math.abs(stringToHash(str)) % AVATAR_COLORS.length];
}

export default getAvatarColorKeyByHash;
