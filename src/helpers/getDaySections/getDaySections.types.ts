export type TGetDaySectionsParams<T> = {
  items: T[];
  getIsoDate: (item: T) => string;
  totalElements?: number;
};
