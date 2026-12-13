import API_ENDPOINT from 'constants/apiEndpoint';
import Api from 'helpers/api';
import { TCommonResponse } from 'types/common';

import { TNoteGroup } from './noteGroups.types';

export async function requestNoteGroups(): Promise<TCommonResponse<TNoteGroup[]>> {
  const response = await Api.get<TCommonResponse<TNoteGroup[]>>(API_ENDPOINT.NOTE_GROUPS);
  return response.data;
}
