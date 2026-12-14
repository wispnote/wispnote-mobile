import API_ENDPOINT from 'constants/apiEndpoint';
import Api from 'helpers/api';
import replaceUrlParams from 'helpers/replaceUrlParams';
import { TCommonResponse } from 'types/common';

import {
  TCreateNoteGroupRequestParams,
  TNoteGroup,
  TNoteGroupDetailRequestParams,
  TNoteGroupMembershipRequestParams,
} from './noteGroups.types';

export async function requestNoteGroups(): Promise<TCommonResponse<TNoteGroup[]>> {
  const response = await Api.get<TCommonResponse<TNoteGroup[]>>(API_ENDPOINT.NOTE_GROUPS);
  return response.data;
}

export async function requestNoteGroupDetail({
  noteGroupId,
}: TNoteGroupDetailRequestParams): Promise<TCommonResponse<TNoteGroup>> {
  const response = await Api.get<TCommonResponse<TNoteGroup>>(
    replaceUrlParams(API_ENDPOINT.NOTE_GROUP_DETAIL, { noteGroupId })
  );
  return response.data;
}

export async function requestCreateNoteGroup(
  params: TCreateNoteGroupRequestParams
): Promise<TCommonResponse<TNoteGroup>> {
  const response = await Api.post<TCommonResponse<TNoteGroup>>(API_ENDPOINT.NOTE_GROUPS, params);
  return response.data;
}

export async function requestDeleteNoteGroup({
  noteGroupId,
}: TNoteGroupDetailRequestParams): Promise<void> {
  await Api.delete<void>(replaceUrlParams(API_ENDPOINT.NOTE_GROUP_DETAIL, { noteGroupId }));
}

export async function requestAddNoteToGroup({
  noteGroupId,
  noteId,
}: TNoteGroupMembershipRequestParams): Promise<void> {
  await Api.post<void>(replaceUrlParams(API_ENDPOINT.NOTE_GROUP_NOTES, { noteGroupId }), {
    noteId,
  });
}
