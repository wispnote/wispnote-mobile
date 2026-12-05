import React from 'react';

import { RegisterForm } from 'components/Forms';

import useHandleRegister from './Register.hooks';
import RegisterBottomContent from './views/RegisterBottomContent';

function Register() {
  const { handleSubmit, isPending, errorMessageId } = useHandleRegister();

  return (
    <RegisterForm
      onSubmit={handleSubmit}
      loading={isPending}
      errorMessageId={errorMessageId}
      bottomContent={<RegisterBottomContent />}
    />
  );
}

export default Register;
