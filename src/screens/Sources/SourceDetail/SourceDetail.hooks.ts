import { useEffect, useState } from 'react';
import { Linking } from 'react-native';
import * as Clipboard from 'expo-clipboard';

import { useNotes } from 'api/notes';
import { useSources } from 'api/sources';
import { NOTE_SOURCES_SIZE } from 'constants/notes';
import { NOOP } from 'constants/noop';
import getNotesWithSources from 'helpers/getNotesWithSources';

import { COPIED_FEEDBACK_MS, SOURCE_NOTES_SIZE } from './SourceDetail.constants';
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
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (!isCopied) {
      return undefined;
    }

    const timeout = setTimeout(() => setIsCopied(false), COPIED_FEEDBACK_MS);

    return () => clearTimeout(timeout);
  }, [isCopied]);

  function handleOpenPress() {
    if (isWebUrl(url)) {
      Linking.openURL(url).catch(NOOP);
    }
  }

  function handleCopyPress() {
    if (isWebUrl(url)) {
      Clipboard.setStringAsync(url)
        .then(() => setIsCopied(true))
        .catch(NOOP);
    }
  }

  return { hasLink: isWebUrl(url), isCopied, handleOpenPress, handleCopyPress };
}
