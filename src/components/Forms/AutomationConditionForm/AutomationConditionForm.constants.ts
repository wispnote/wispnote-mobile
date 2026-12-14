import { object, string } from 'yup';

export const AUTOMATION_CONDITION_MAX_LENGTH = 500;

export const FORM_VALIDATION_SCHEMA = object().shape({
  condition: string().trim().required('validation.automationCondition.required'),
});
