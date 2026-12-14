import { TNoteGroup } from 'api/noteGroups/noteGroups.types';

export type TNoteGroupCardProps = {
  noteGroup: TNoteGroup;
  hasOpenAutomation?: boolean;
  onPress?: (noteGroup: TNoteGroup) => void;
};
