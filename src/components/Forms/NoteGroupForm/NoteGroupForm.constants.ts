import { object, string } from 'yup';

import { TNoteGroupFormData } from './NoteGroupForm.types';

export const NOTE_GROUP_TITLE_MAX_LENGTH = 100;
export const NOTE_GROUP_DESCRIPTION_MAX_LENGTH = 500;

export const FORM_VALIDATION_SCHEMA = object().shape({
  title: string().trim().required('validation.noteGroupTitle.required'),
  description: string().trim().default(''),
});

export const FORM_DEFAULT_VALUES: TNoteGroupFormData = {
  title: '',
  description: '',
};
