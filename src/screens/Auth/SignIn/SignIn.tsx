import React from 'react';

import { SignInForm } from 'components/Forms';

import useHandleSignIn from './SignIn.hooks';
import SignInBottomContent from './views/SignInBottomContent';

function SignIn() {
  const { handleSubmit, isPending, errorMessageId } = useHandleSignIn();

  return (
    <SignInForm
      onSubmit={handleSubmit}
      loading={isPending}
      errorMessageId={errorMessageId}
      bottomContent={<SignInBottomContent />}
    />
  );
}

export default SignIn;
