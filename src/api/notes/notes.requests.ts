import API_ENDPOINT from 'constants/apiEndpoint';
import Api from 'helpers/api';
import { TCommonResponse, TPaginatedResponse, TPaginationRequestParams } from 'types/common';

import { TCreateNoteRequestParams, TNote, TNotesFilterParams } from './notes.types';

export async function requestCreateNote(
  params: TCreateNoteRequestParams
): Promise<TCommonResponse<TNote>> {
  const response = await Api.post<TCommonResponse<TNote>>(API_ENDPOINT.NOTES, params);
  return response.data;
}

export async function requestNotes({
  pageParam,
  size = 20,
  ...filterParams
}: TPaginationRequestParams<TNotesFilterParams>): Promise<TPaginatedResponse<TNote>> {
  const response = await Api.get<TPaginatedResponse<TNote>>(API_ENDPOINT.NOTES, {
    params: { page: pageParam, size, ...filterParams },
  });
  return response.data;
}
