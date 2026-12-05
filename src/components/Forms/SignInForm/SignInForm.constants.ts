import { object } from 'yup';

import { EMAIL_VALIDATION, PASSWORD_REQUIRED_VALIDATION } from 'constants/validation';

import { TSignInFormData } from './SignInForm.types';

export const FORM_VALIDATION_SCHEMA = object().shape({
  email: EMAIL_VALIDATION,
  password: PASSWORD_REQUIRED_VALIDATION,
});

export const FORM_DEFAULT_VALUES: TSignInFormData = {
  email: '',
  password: '',
};
