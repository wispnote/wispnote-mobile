import React from 'react';

import { NoteGroupForm } from 'components/Forms';

import useHandleCreateNoteGroup from './GroupCreate.hooks';

function GroupCreate() {
  const { handleSubmit, isPending, errorMessageId } = useHandleCreateNoteGroup();

  return (
    <NoteGroupForm onSubmit={handleSubmit} loading={isPending} errorMessageId={errorMessageId} />
  );
}

export default GroupCreate;
