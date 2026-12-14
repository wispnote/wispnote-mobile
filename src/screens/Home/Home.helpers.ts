import { TNoteVolume, TNoteWeekdayVolume } from 'api/notes/notes.types';
import Weekday, { getLabelIdByWeekday } from 'enums/Weekday';

import {
  VOLUME_BAR_MIN_HEIGHT,
  VOLUME_PLOT_HEIGHT,
  VOLUME_SCALE_ROUND_UNITS,
  VOLUME_WEEKDAYS,
} from './Home.constants';
import { TGetVolumeColumnsParams, THomeVolumeColumn, THomeVolumeScaleStep } from './Home.types';

function toCountByWeekday(volumes: TNoteWeekdayVolume[]): Map<Weekday, number> {
  return new Map(volumes.map(({ dayOfWeek, noteCount }) => [dayOfWeek, noteCount]));
}

export function getVolumeColumns({
  current,
  average,
}: TGetVolumeColumnsParams): THomeVolumeColumn[] {
  const currentByWeekday = toCountByWeekday(current);
  const averageByWeekday = toCountByWeekday(average);
  const todayWeekday = current[current.length - 1]?.dayOfWeek;

  return VOLUME_WEEKDAYS.map((dayOfWeek) => ({
    dayOfWeek,
    labelId: getLabelIdByWeekday(dayOfWeek),
    average: averageByWeekday.get(dayOfWeek) ?? 0,
    current: currentByWeekday.get(dayOfWeek),
    isToday: dayOfWeek === todayWeekday,
  }));
}

export function getVolumePeak(columns: THomeVolumeColumn[]): number {
  return columns.reduce((peak, column) => Math.max(peak, column.average, column.current ?? 0), 0);
}

export function getVolumeTotal(current: TNoteWeekdayVolume[]): number {
  return current.reduce((total, { noteCount }) => total + noteCount, 0);
}

export function hasVolumeData({ current, average }: TNoteVolume): boolean {
  return [...current, ...average].some(({ noteCount }) => noteCount > 0);
}

function getTopScaleValue(scaleMax: number): number {
  const unit = VOLUME_SCALE_ROUND_UNITS.find((roundUnit) => scaleMax >= roundUnit) ?? 1;

  return Math.floor(scaleMax / unit) * unit;
}

export function getVolumeScaleSteps(scaleMax: number): THomeVolumeScaleStep[] {
  const top = getTopScaleValue(scaleMax);
  const values = top > 0 && top % 2 === 0 ? [top, top / 2, 0] : [top, 0];

  return [...new Set(values)].map((value) => ({
    key: `step-${value}`,
    label: String(value),
    ratio: scaleMax > 0 ? value / scaleMax : 0,
  }));
}

export function getVolumeBarHeight(value: number, scaleMax: number): number {
  if (value <= 0 || scaleMax <= 0) {
    return 0;
  }

  return Math.max((value / scaleMax) * VOLUME_PLOT_HEIGHT, VOLUME_BAR_MIN_HEIGHT);
}

export function formatVolumeCount(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}
