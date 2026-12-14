import { TNoteGroupReference } from 'api/noteGroups/noteGroups.types';
import EnrichmentStatus from 'enums/EnrichmentStatus';
import NoteKind from 'enums/NoteKind';
import NoteSearchMode from 'enums/NoteSearchMode';
import SourceKind from 'enums/SourceKind';
import Weekday from 'enums/Weekday';

export type TNoteSource = {
  kind: SourceKind;
  title?: string;
  url?: string;
  filePath?: string;
  appName?: string;
  bundleId?: string;
  documentId?: string;
  pageCount?: number;
  metadata?: Record<string, unknown>;
};

export type TNote = {
  id: string;
  sourceId: string;
  kind: NoteKind;
  selectedText: string;
  userNote: string;
  contextBefore: string;
  contextAfter: string;
  section?: string;
  pageNumber?: number;
  location?: Record<string, unknown>;
  windowTitle?: string;
  enrichmentStatus: EnrichmentStatus;
  createdAt: string;
};

export type TNoteDetail = TNote & {
  noteGroups: TNoteGroupReference[];
};

export type TNotesFilterParams = {
  sortBy?: 'createdAt' | 'updatedAt' | 'pageNumber';
  isAscending?: boolean;
  sourceId?: string;
  noteGroupId?: string;
  kind?: NoteKind;
  search?: string;
  searchMode?: NoteSearchMode;
};

export type TNotesListOptions = TNotesFilterParams & {
  size?: number;
};

export type TNoteDetailRequestParams = {
  noteId: string;
};

export type TUpdateNoteRequestParams = TNoteDetailRequestParams & {
  userNote: string;
};

export type TCreateNoteRequestParams = {
  source: TNoteSource;
  kind: NoteKind;
  selectedText?: string;
  userNote?: string;
  contextBefore?: string;
  contextAfter?: string;
  section?: string;
  pageNumber?: number;
  location?: Record<string, unknown>;
  windowTitle?: string;
  rawCapture?: Record<string, unknown>;
};

export type TNoteWeekdayVolume = {
  dayOfWeek: Weekday;
  noteCount: number;
};

export type TNoteVolume = {
  current: TNoteWeekdayVolume[];
  average: TNoteWeekdayVolume[];
  monthNoteCount: number;
};
