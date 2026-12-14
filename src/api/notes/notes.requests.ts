import API_ENDPOINT from 'constants/apiEndpoint';
import Api from 'helpers/api';
import replaceUrlParams from 'helpers/replaceUrlParams';
import { TCommonResponse, TPaginatedResponse, TPaginationRequestParams } from 'types/common';

import {
  TCreateNoteRequestParams,
  TNote,
  TNoteDetail,
  TNoteDetailRequestParams,
  TNoteVolume,
  TNotesFilterParams,
  TUpdateNoteRequestParams,
} from './notes.types';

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

export async function requestNoteDetail({
  noteId,
}: TNoteDetailRequestParams): Promise<TCommonResponse<TNoteDetail>> {
  const response = await Api.get<TCommonResponse<TNoteDetail>>(
    replaceUrlParams(API_ENDPOINT.NOTE_DETAIL, { noteId })
  );
  return response.data;
}

export async function requestUpdateNote({
  noteId,
  userNote,
}: TUpdateNoteRequestParams): Promise<TCommonResponse<TNote>> {
  const response = await Api.put<TCommonResponse<TNote>>(
    replaceUrlParams(API_ENDPOINT.NOTE_DETAIL, { noteId }),
    { userNote }
  );
  return response.data;
}

export async function requestDeleteNote({ noteId }: TNoteDetailRequestParams): Promise<void> {
  await Api.delete<void>(replaceUrlParams(API_ENDPOINT.NOTE_DETAIL, { noteId }));
}

export async function requestNoteVolume(): Promise<TCommonResponse<TNoteVolume>> {
  const response = await Api.get<TCommonResponse<TNoteVolume>>(API_ENDPOINT.NOTE_VOLUME);
  return response.data;
}
