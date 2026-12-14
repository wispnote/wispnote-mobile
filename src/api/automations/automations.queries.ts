const automationKeys = {
  all: ['automations'] as const,
  list: () => [...automationKeys.all, 'list'] as const,
  filters: (filterParams: string) =>
    [...automationKeys.list(), 'filters', { filterParams }] as const,
};

export default automationKeys;
