import { Ref } from 'react';

export type TDetachModalHandle<T = undefined> = {
  show: (state?: T) => void;
  hide: () => void;
};

export type TUseDetachModalRefParams<T = undefined> = {
  ref?: Ref<TDetachModalHandle<T>>;
};
