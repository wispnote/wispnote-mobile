import API_ENDPOINT from 'constants/apiEndpoint';
import Api from 'helpers/api';
import { TCommonResponse } from 'types/common';

import {
  TFeatureFlags,
  TMemberSetting,
  TUpdateMemberSettingRequestParams,
} from './memberSettings.types';

export async function requestMemberSetting(): Promise<TCommonResponse<TMemberSetting>> {
  const response = await Api.get<TCommonResponse<TMemberSetting>>(API_ENDPOINT.MEMBER_SETTINGS);
  return response.data;
}

export async function requestUpdateMemberSetting(
  params: TUpdateMemberSettingRequestParams
): Promise<TCommonResponse<TMemberSetting>> {
  const response = await Api.put<TCommonResponse<TMemberSetting>>(
    API_ENDPOINT.MEMBER_SETTINGS,
    params
  );
  return response.data;
}

export async function requestFeatureFlags(): Promise<TCommonResponse<TFeatureFlags>> {
  const response = await Api.get<TCommonResponse<TFeatureFlags>>(API_ENDPOINT.MEMBER_FEATURE_FLAGS);
  return response.data;
}
