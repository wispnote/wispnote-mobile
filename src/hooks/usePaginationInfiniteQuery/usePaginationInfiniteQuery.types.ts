import { UndefinedInitialDataInfiniteOptions } from '@tanstack/react-query';

export type TUsePaginationInfiniteQueryParams<T> = Omit<
  UndefinedInitialDataInfiniteOptions<T>,
  'getNextPageParam'
>;
