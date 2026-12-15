import React from 'react';

import Box from 'components/core/Box';

import { AI_PERMISSION_NOTES, VISUAL_MAX_WIDTH } from '../AiPermission.constants';
import { TAiPermissionNotesProps } from '../AiPermission.types';
import AiPermissionNoteRow from './AiPermissionNoteRow';

function AiPermissionNotes({ hasGroups }: TAiPermissionNotesProps) {
  return (
    <Box width="100%" maxWidth={VISUAL_MAX_WIDTH} gap="sm">
      {AI_PERMISSION_NOTES.map((note, index) => (
        <AiPermissionNoteRow key={note.titleId} note={note} hasGroup={hasGroups} index={index} />
      ))}
    </Box>
  );
}

export default AiPermissionNotes;
