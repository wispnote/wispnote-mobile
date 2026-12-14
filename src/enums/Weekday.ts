import { TI18nId } from 'types/common';

enum Weekday {
  MONDAY = 'MONDAY',
  TUESDAY = 'TUESDAY',
  WEDNESDAY = 'WEDNESDAY',
  THURSDAY = 'THURSDAY',
  FRIDAY = 'FRIDAY',
  SATURDAY = 'SATURDAY',
  SUNDAY = 'SUNDAY',
}

const MAP: Record<Weekday, { labelId: TI18nId }> = {
  [Weekday.MONDAY]: {
    labelId: 'label.weekday.monday',
  },
  [Weekday.TUESDAY]: {
    labelId: 'label.weekday.tuesday',
  },
  [Weekday.WEDNESDAY]: {
    labelId: 'label.weekday.wednesday',
  },
  [Weekday.THURSDAY]: {
    labelId: 'label.weekday.thursday',
  },
  [Weekday.FRIDAY]: {
    labelId: 'label.weekday.friday',
  },
  [Weekday.SATURDAY]: {
    labelId: 'label.weekday.saturday',
  },
  [Weekday.SUNDAY]: {
    labelId: 'label.weekday.sunday',
  },
};

export function getLabelIdByWeekday(weekday: Weekday): TI18nId {
  return MAP[weekday]?.labelId ?? 'label.weekday.monday';
}

export default Weekday;
