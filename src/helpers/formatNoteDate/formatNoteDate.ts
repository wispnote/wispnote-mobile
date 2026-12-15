import formatTime from 'helpers/formatTime';
import getDayStart from 'helpers/getDayStart';

import { NOTE_DATE_FORMAT, NOTE_DATE_WITH_YEAR_FORMAT } from './formatNoteDate.constants';
import { TFormatNoteDateParams } from './formatNoteDate.types';

function formatNoteDate({ isoDate, t, style = 'relative' }: TFormatNoteDateParams): string {
  const date = new Date(isoDate);
  const time = date.getTime();

  if (time >= getDayStart(0) || (style === 'time' && time >= getDayStart(1))) {
    return formatTime(isoDate);
  }

  if (time >= getDayStart(1)) {
    return style === 'relativeWithTime'
      ? t('label.yesterdayAt', { time: formatTime(isoDate) })
      : t('label.yesterday');
  }

  const isThisYear = date.getFullYear() === new Date().getFullYear();

  return date.toLocaleDateString(
    undefined,
    isThisYear ? NOTE_DATE_FORMAT : NOTE_DATE_WITH_YEAR_FORMAT
  );
}

export default formatNoteDate;
