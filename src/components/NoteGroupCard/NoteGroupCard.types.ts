import { TNoteGroup } from 'api/noteGroups/noteGroups.types';

export type TNoteGroupCardProps = {
  noteGroup: TNoteGroup;
  hasOpenAutomation?: boolean;
  descriptionNumberOfLines?: number;
  onPress?: (noteGroup: TNoteGroup) => void;
};
