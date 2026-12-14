const noteKeys = {
  all: ['notes'] as const,
  list: () => [...noteKeys.all, 'list'] as const,
  filters: (filterParams: string) => [...noteKeys.list(), 'filters', { filterParams }] as const,
  details: () => [...noteKeys.all, 'detail'] as const,
  detail: (id: string) => [...noteKeys.details(), id] as const,
  volume: () => [...noteKeys.all, 'volume'] as const,
};

export default noteKeys;
