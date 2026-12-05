import { useMutation } from '@tanstack/react-query';

import mutateAsyncPromise from 'helpers/mutateAsyncPromise';

import { requestCreateNote } from './notes.requests';

// Awaitable on purpose: several chat messages can be in flight at once and each one needs its own
// result. Callbacks passed to `mutate` only fire for the latest call.
export function useCreateNote() {
  const { mutateAsync: createNote } = useMutation({
    mutationFn: requestCreateNote,
  });

  return {
    createNote: mutateAsyncPromise(createNote),
  };
}
