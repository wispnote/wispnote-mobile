function getDayStart(daysAgo: number): number {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() - daysAgo);

  return date.getTime();
}

export default getDayStart;
