import { string } from 'yup';

export const PASSWORD_MIN_LENGTH = 8;
export const VERIFICATION_CODE_LENGTH = 6;

export const EMAIL_VALIDATION = string()
  .trim()
  .required('validation.email.required')
  .email('validation.email.invalid');

export const PASSWORD_REQUIRED_VALIDATION = string().required('validation.password.required');

export const PASSWORD_VALIDATION = string()
  .required('validation.password.required')
  .min(PASSWORD_MIN_LENGTH, 'validation.password.tooShort');

export const VERIFICATION_CODE_VALIDATION = string()
  .required('validation.code.required')
  .matches(new RegExp(`^\\d{${VERIFICATION_CODE_LENGTH}}$`), 'validation.code.invalid');
