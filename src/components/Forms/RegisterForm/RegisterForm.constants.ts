import { object, ref, string } from 'yup';

import { EMAIL_VALIDATION, PASSWORD_VALIDATION } from 'constants/validation';

import { TRegisterFormData } from './RegisterForm.types';

export const FORM_VALIDATION_SCHEMA = object().shape({
  email: EMAIL_VALIDATION,
  password: PASSWORD_VALIDATION,
  passwordConfirm: string()
    .required('validation.passwordConfirm.required')
    .oneOf([ref('password')], 'validation.passwordConfirm.mismatch'),
});

export const FORM_DEFAULT_VALUES: TRegisterFormData = {
  email: '',
  password: '',
  passwordConfirm: '',
};
