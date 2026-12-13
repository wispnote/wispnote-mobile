import { TDayGroups } from './groupByDay.types';

function getDayStart(daysAgo: number): number {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() - daysAgo);

  return date.getTime();
}

function groupByDay<T>(items: T[], getIsoDate: (item: T) => string): TDayGroups<T> {
  const todayStart = getDayStart(0);
  const yesterdayStart = getDayStart(1);
  const groups: TDayGroups<T> = { today: [], yesterday: [], earlier: [] };

  items.forEach((item) => {
    const time = new Date(getIsoDate(item)).getTime();

    if (time >= todayStart) {
      groups.today.push(item);
    } else if (time >= yesterdayStart) {
      groups.yesterday.push(item);
    } else {
      groups.earlier.push(item);
    }
  });

  return groups;
}

export default groupByDay;
