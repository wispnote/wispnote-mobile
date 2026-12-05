import { object } from 'yup';

import { VERIFICATION_CODE_VALIDATION } from 'constants/validation';

import { TVerifyEmailFormData } from './VerifyEmailForm.types';

export const FORM_VALIDATION_SCHEMA = object().shape({
  code: VERIFICATION_CODE_VALIDATION,
});

export const FORM_DEFAULT_VALUES: TVerifyEmailFormData = {
  code: '',
};
