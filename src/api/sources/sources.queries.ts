const sourceKeys = {
  all: ['sources'] as const,
  list: () => [...sourceKeys.all, 'list'] as const,
  filters: (filterParams: string) => [...sourceKeys.list(), 'filters', { filterParams }] as const,
};

export default sourceKeys;
