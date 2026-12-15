export const NOTE_DATE_FORMAT: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };

export const NOTE_DATE_WITH_YEAR_FORMAT: Intl.DateTimeFormatOptions = {
  ...NOTE_DATE_FORMAT,
  year: 'numeric',
};
