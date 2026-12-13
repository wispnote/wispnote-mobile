# State

## Where state lives

| Kind | Home |
| --- | --- |
| Server data (notes, groups, sources, member) | TanStack Query cache, through `src/api/[domain]` hooks |
| Client state shared across screens (theme, session, list filters) | A context provider |
| State of one screen or component | `useState` there |
| Form state | `react-hook-form` |
| Captures waiting to upload | The outbox file shared with the share extension, outside React |

**Server data is never copied into context.** With TanStack Query that would be a second cache that
goes stale. Providers hold client state only.

No Redux, MobX or Zustand.

## Provider pattern

```
src/context/[Feature]Provider/
├── [Feature]Provider.tsx          createContext + provider, state in useState
├── [Feature]Provider.types.ts     T[Feature]State, T[Feature]Dispatch, T[Feature]Context
├── [Feature]Provider.constants.ts INITIAL_STATE, INITIAL_DISPATCH
└── index.ts                       export { default, use[Feature]Context } from './[Feature]Provider';
```

- Context value is `{ [feature]State, [feature]Dispatch }`: data in one, functions in the other.
- State is `useState`, not `useReducer`. Dispatch functions are plain inner functions.
- Consumers use `use[Feature]Context()`, never `useContext` directly.
- `INITIAL_DISPATCH` uses `NOOP` from `constants/noop` for each function.
- Providers nest in `App.tsx`, inside `QueryClientProvider`.

## Sign-out

`authDispatch.signOut()` in `AuthProvider` removes the tokens and calls `queryClient.clear()`; an
expired session does the same through `onSessionExpired` from `configs/requestConfig`. A provider
holding anything tied to the signed-in member exposes a `clear()` dispatch that resets to
`INITIAL_STATE`, and `hooks/useSignOut` calls it before `authDispatch.signOut()`. Screens sign out
through `useSignOut`, never through `authDispatch` directly. `ChatProvider` is the example. Device-level
state (theme and palette, stored under `STORAGE_KEYS.APPEARANCE`) is exempt.

## Local storage

Tokens live in the keychain through `helpers/secureStorage` (`loadTokens` once at start, then the
synchronous `getTokens`, `saveTokens`, `removeTokens`). Nothing else reads the keychain. Other values
use an enum of keys (`STORAGE_KEYS`) in `helpers/storage`, never the storage library directly.
`helpers/storage` wraps AsyncStorage with `readStorage`, `writeStorage` and `removeStorage`.
