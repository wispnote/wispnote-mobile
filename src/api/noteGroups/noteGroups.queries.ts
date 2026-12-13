const noteGroupKeys = {
  all: ['noteGroups'] as const,
  list: () => [...noteGroupKeys.all, 'list'] as const,
  details: () => [...noteGroupKeys.all, 'detail'] as const,
  detail: (id: string) => [...noteGroupKeys.details(), id] as const,
};

export default noteGroupKeys;
