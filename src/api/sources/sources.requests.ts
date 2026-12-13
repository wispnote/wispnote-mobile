import API_ENDPOINT from 'constants/apiEndpoint';
import Api from 'helpers/api';
import { TPaginatedResponse, TPaginationRequestParams } from 'types/common';

import { TSource, TSourcesFilterParams } from './sources.types';

export async function requestSources({
  pageParam,
  size = 20,
  ...filterParams
}: TPaginationRequestParams<TSourcesFilterParams>): Promise<TPaginatedResponse<TSource>> {
  const response = await Api.get<TPaginatedResponse<TSource>>(API_ENDPOINT.SOURCES, {
    params: { page: pageParam, size, ...filterParams },
  });
  return response.data;
}
