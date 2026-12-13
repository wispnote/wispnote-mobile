const memberSettingKeys = {
  all: ['memberSettings'] as const,
  setting: () => [...memberSettingKeys.all, 'setting'] as const,
  featureFlags: () => [...memberSettingKeys.all, 'featureFlags'] as const,
};

export default memberSettingKeys;
