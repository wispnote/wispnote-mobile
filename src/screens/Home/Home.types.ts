import { TNoteGroup } from 'api/noteGroups/noteGroups.types';
import { TNote, TNoteVolume, TNoteWeekdayVolume } from 'api/notes/notes.types';
import Weekday from 'enums/Weekday';
import { TThemeColorKey } from 'theme/theme.types';
import { TI18nId } from 'types/common';
import { TNoteWithSource } from 'types/note';

export type THomeSectionTitleProps = {
  titleId: TI18nId;
  onPress: () => void;
  testID: string;
};

export type THomeGroupsProps = {
  noteGroups: TNoteGroup[];
  openAutomationGroupIds: string[];
  onSeeAllPress: () => void;
  onNoteGroupPress: (noteGroup: TNoteGroup) => void;
};

export type THomeLatestNotesProps = {
  latestNotes: TNoteWithSource[];
  onSeeAllPress: () => void;
  onNotePress: (note: TNote) => void;
};

export type THomeHeroProps = {
  monthNoteCount: number;
};

export type THomeVolumeColumn = {
  dayOfWeek: Weekday;
  labelId: TI18nId;
  average: number;
  current?: number;
  isToday: boolean;
};

export type THomeVolumeScaleStep = {
  key: string;
  label: string;
  ratio: number;
};

export type TGetVolumeColumnsParams = {
  current: TNoteWeekdayVolume[];
  average: TNoteWeekdayVolume[];
};

export type THomeVolumeProps = {
  noteVolume: TNoteVolume;
};

export type THomeVolumeStatProps = {
  labelId: TI18nId;
  value: number;
  color: TThemeColorKey;
};

export type THomeVolumePlotProps = {
  columns: THomeVolumeColumn[];
  scaleMax: number;
  scaleSteps: THomeVolumeScaleStep[];
  selectedIndex: number;
  onSelect: (index: number) => void;
};

export type THomeVolumeColumnProps = {
  column: THomeVolumeColumn;
  index: number;
  scaleMax: number;
  isSelected: boolean;
  isDimmed: boolean;
  onSelect: (index: number) => void;
};

export type THomeVolumeBarProps = {
  value: number;
  scaleMax: number;
  color: TThemeColorKey;
};

export type THomeVolumeGridLinesProps = {
  scaleSteps: THomeVolumeScaleStep[];
};

export type THomeVolumeScaleLabelsProps = {
  scaleSteps: THomeVolumeScaleStep[];
};

export type THomeVolumeWeekdayLabelsProps = {
  columns: THomeVolumeColumn[];
  selectedIndex: number;
};
