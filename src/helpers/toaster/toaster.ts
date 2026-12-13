import { CheckIcon } from 'components/Icons';

import { toasterRef } from 'App';

import { TShowToasterParams } from './toaster.types';

function showErrorToaster(params: TShowToasterParams): void {
  toasterRef.current?.show({ ...params, variant: 'error' });
}

function showSuccessToaster(params: TShowToasterParams): void {
  toasterRef.current?.show({ icon: CheckIcon, ...params, variant: 'success' });
}

function showWarningToaster(params: TShowToasterParams): void {
  toasterRef.current?.show({ ...params, variant: 'warning' });
}

function showNaturalToaster(params: TShowToasterParams): void {
  toasterRef.current?.show({ ...params, variant: 'natural' });
}

export default {
  error: showErrorToaster,
  success: showSuccessToaster,
  warning: showWarningToaster,
  natural: showNaturalToaster,
};
