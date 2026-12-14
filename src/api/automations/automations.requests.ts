import API_ENDPOINT from 'constants/apiEndpoint';
import Api from 'helpers/api';
import replaceUrlParams from 'helpers/replaceUrlParams';
import { TCommonResponse, TPaginatedResponse, TPaginationRequestParams } from 'types/common';

import {
  TAutomation,
  TAutomationDetailRequestParams,
  TAutomationsFilterParams,
  TCreateAutomationRequestParams,
  TToggleAutomationRequestParams,
  TUpdateAutomationRequestParams,
} from './automations.types';

export async function requestAutomations({
  pageParam,
  size = 20,
  ...filterParams
}: TPaginationRequestParams<TAutomationsFilterParams>): Promise<TPaginatedResponse<TAutomation>> {
  const response = await Api.get<TPaginatedResponse<TAutomation>>(API_ENDPOINT.AUTOMATIONS, {
    params: { page: pageParam, size, ...filterParams },
  });
  return response.data;
}

export async function requestCreateAutomation(
  params: TCreateAutomationRequestParams
): Promise<TCommonResponse<TAutomation>> {
  const response = await Api.post<TCommonResponse<TAutomation>>(API_ENDPOINT.AUTOMATIONS, params);
  return response.data;
}

export async function requestUpdateAutomation({
  automationId,
  ...params
}: TUpdateAutomationRequestParams): Promise<TCommonResponse<TAutomation>> {
  const response = await Api.put<TCommonResponse<TAutomation>>(
    replaceUrlParams(API_ENDPOINT.AUTOMATION_DETAIL, { automationId }),
    params
  );
  return response.data;
}

export async function requestToggleAutomation({
  automationId,
  enabled,
}: TToggleAutomationRequestParams): Promise<TCommonResponse<TAutomation>> {
  const response = await Api.patch<TCommonResponse<TAutomation>>(
    replaceUrlParams(API_ENDPOINT.AUTOMATION_DETAIL, { automationId }),
    { enabled }
  );
  return response.data;
}

export async function requestDeleteAutomation({
  automationId,
}: TAutomationDetailRequestParams): Promise<void> {
  await Api.delete<void>(replaceUrlParams(API_ENDPOINT.AUTOMATION_DETAIL, { automationId }));
}
