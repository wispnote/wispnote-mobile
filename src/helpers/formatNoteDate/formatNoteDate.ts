import formatTime from 'helpers/formatTime';

function formatNoteDate(isoDate: string): string {
  const date = new Date(isoDate);

  if (date.toDateString() === new Date().toDateString()) {
    return formatTime(isoDate);
  }

  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export default formatNoteDate;
