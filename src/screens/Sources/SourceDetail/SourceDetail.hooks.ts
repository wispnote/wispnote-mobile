import { Linking } from 'react-native';
import * as Clipboard from 'expo-clipboard';

import { useNotes } from 'api/notes';
import { useSources } from 'api/sources';
import { NOTE_SOURCES_SIZE } from 'constants/notes';
import getNotesWithSources from 'helpers/getNotesWithSources';
import toaster from 'helpers/toaster';

import { SOURCE_NOTES_SIZE } from './SourceDetail.constants';
import { isWebUrl } from './SourceDetail.helpers';
import { TUseSourceDetailParams, TUseSourceLinkActionsParams } from './SourceDetail.types';

export function useSourceDetail({ sourceId }: TUseSourceDetailParams) {
  const {
    data: sources,
    isLoading,
    isError,
    refetch,
  } = useSources({ options: { size: NOTE_SOURCES_SIZE } });
  const { data: notes, isLoading: isNotesLoading } = useNotes({
    options: { sourceId, size: SOURCE_NOTES_SIZE },
  });

  return {
    source: sources.find((source) => source.id === sourceId),
    notes: getNotesWithSources(notes, sources),
    isNotesLoading,
    isLoading,
    isError,
    refetch,
  };
}

export function useSourceLinkActions({ url }: TUseSourceLinkActionsParams) {
  function handleLinkError() {
    toaster.error({ titleId: 'errors.unexpectedError' });
  }

  function handleOpenPress() {
    if (isWebUrl(url)) {
      Linking.openURL(url).catch(handleLinkError);
    }
  }

  function handleCopyPress() {
    if (isWebUrl(url)) {
      Clipboard.setStringAsync(url)
        .then(() => toaster.success({ titleId: 'label.linkCopied' }))
        .catch(handleLinkError);
    }
  }

  return { hasLink: isWebUrl(url), handleOpenPress, handleCopyPress };
}
