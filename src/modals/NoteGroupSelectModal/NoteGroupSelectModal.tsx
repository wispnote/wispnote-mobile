import React from 'react';

import Box from 'components/core/Box';
import DetachModal from 'components/core/DetachModal';
import Text from 'components/core/Text';

import { TNoteGroup } from 'api/noteGroups/noteGroups.types';
import useDetachModalRef from 'hooks/useDetachModalRef';

import {
  TNoteGroupSelectModalProps,
  TNoteGroupSelectModalState,
} from './NoteGroupSelectModal.types';
import NoteGroupSelectItem from './views/NoteGroupSelectItem';

function NoteGroupSelectModal({ ref }: TNoteGroupSelectModalProps) {
  const { detachModalRef, state, hideModal, clearState } =
    useDetachModalRef<TNoteGroupSelectModalState>({ ref });

  function handleSelect(noteGroup: TNoteGroup) {
    state?.onSelect(noteGroup);
    hideModal();
  }

  return (
    <DetachModal ref={detachModalRef} onDismiss={clearState}>
      {state && (
        <>
          <Text textId="modals.noteGroupSelect.title" variant="titleSection" />
          {state.noteGroups.length === 0 ? (
            <Text
              textId={state.emptyTextId ?? 'modals.noteGroupSelect.empty'}
              variant="textBodySub"
              color="textSecondary"
              mt="s"
            />
          ) : (
            <Box mt="s">
              {state.noteGroups.map((noteGroup) => (
                <NoteGroupSelectItem
                  key={noteGroup.id}
                  noteGroup={noteGroup}
                  onPress={handleSelect}
                />
              ))}
            </Box>
          )}
        </>
      )}
    </DetachModal>
  );
}

export default NoteGroupSelectModal;
