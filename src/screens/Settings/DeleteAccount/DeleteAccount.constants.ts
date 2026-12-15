import { object, string } from 'yup';

import { TI18nId } from 'types/common';

import { TDeleteAccountFormData } from './DeleteAccount.types';

export const DELETE_ACCOUNT_CONFIRMATION_WORD = 'DELETE';

export const FORM_VALIDATION_SCHEMA = object().shape({
  confirmation: string()
    .trim()
    .required('validation.deleteAccountConfirmation.required')
    .matches(
      new RegExp(`^${DELETE_ACCOUNT_CONFIRMATION_WORD}$`, 'i'),
      'validation.deleteAccountConfirmation.mismatch'
    ),
});

export const FORM_DEFAULT_VALUES: TDeleteAccountFormData = {
  confirmation: '',
};

export const DELETE_ACCOUNT_CONSEQUENCES: TI18nId[] = [
  'screens.deleteAccount.consequence.notes',
  'screens.deleteAccount.consequence.groups',
  'screens.deleteAccount.consequence.devices',
  'screens.deleteAccount.consequence.noUndo',
];

export const DELETE_ACCOUNT_CONSEQUENCE_ICON_SIZE = 18;
export const DELETE_ACCOUNT_CONSEQUENCE_MIN_HEIGHT = 48;
