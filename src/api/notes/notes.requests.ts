import API_ENDPOINT from 'constants/apiEndpoint';
import Api from 'helpers/api';
import { TCommonResponse } from 'types/common';

import { TCreateNoteRequestParams, TNote } from './notes.types';

export async function requestCreateNote(
  params: TCreateNoteRequestParams
): Promise<TCommonResponse<TNote>> {
  const response = await Api.post<TCommonResponse<TNote>>(API_ENDPOINT.NOTES, params);
  return response.data;
}
