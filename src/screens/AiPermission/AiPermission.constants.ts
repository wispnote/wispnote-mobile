import { File06Icon, Globe01Icon, Link03Icon } from 'components/Icons';

import { TAiPermissionNote, TAiPermissionSlide } from './AiPermission.types';

export const SLIDE_DURATION = 4000;
export const SLIDE_TRANSITION_DURATION = 400;
export const BACK_TAP_AREA_RATIO = 1 / 3;
export const NOTE_ENTER_DELAY = 250;
export const PROGRESS_BAR_HEIGHT = 3;
export const NOTE_ICON_BOX_SIZE = 36;
export const NOTE_ICON_SIZE = 18;
export const ASK_ICON_BOX_SIZE = 120;
export const ASK_ICON_SIZE = 56;
export const VISUAL_MAX_WIDTH = 320;
export const ACTIONS_MIN_HEIGHT = 112;

export const AI_PERMISSION_SLIDES: TAiPermissionSlide[] = [
  {
    visual: 'notes',
    titleId: 'screens.aiPermission.save.title',
    descriptionId: 'screens.aiPermission.save.description',
  },
  {
    visual: 'groups',
    titleId: 'screens.aiPermission.sort.title',
    descriptionId: 'screens.aiPermission.sort.description',
  },
  {
    visual: 'ask',
    titleId: 'screens.aiPermission.ask.title',
    descriptionId: 'screens.aiPermission.ask.description',
  },
];

export const LAST_SLIDE_INDEX = AI_PERMISSION_SLIDES.length - 1;

export const AI_PERMISSION_NOTES: TAiPermissionNote[] = [
  {
    titleId: 'screens.aiPermission.note.recipe',
    groupId: 'screens.aiPermission.group.recipes',
    icon: Link03Icon,
    color: 'avatarSunburst',
  },
  {
    titleId: 'screens.aiPermission.note.quote',
    groupId: 'screens.aiPermission.group.books',
    icon: File06Icon,
    color: 'avatarOrchid',
  },
  {
    titleId: 'screens.aiPermission.note.trip',
    groupId: 'screens.aiPermission.group.travel',
    icon: Globe01Icon,
    color: 'avatarSky',
  },
];
