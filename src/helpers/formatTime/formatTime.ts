// "2026-12-04T19:35:00.000Z" -> "22:35" in the device's time zone
function formatTime(isoDate: string): string {
  const date = new Date(isoDate);
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  return `${hours}:${minutes}`;
}

export default formatTime;
