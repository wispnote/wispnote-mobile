const noteGroupKeys = {
  all: ['noteGroups'] as const,
  list: () => [...noteGroupKeys.all, 'list'] as const,
};

export default noteGroupKeys;
