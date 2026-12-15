import getDayStart from 'helpers/getDayStart';

import { TDayGroups } from './groupByDay.types';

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
