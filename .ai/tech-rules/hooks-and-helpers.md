# Hooks and helpers

## Shared hooks: `src/hooks/[useName]/`

```
useName/
├── index.ts            export { default } from './useName';
├── useName.ts          (.tsx only if it returns JSX)
└── useName.types.ts    params and return types
```

- A hook takes **one params object** and returns **an object**: data, functions, loading and error
  flags.
- Params type is `TUseNameParams`, in `.types.ts`.
- A hook goes here when two modules use it. Used by one screen, it stays in that screen's
  `.hooks.ts`.
- API hooks do not go here; they live in `src/api/[domain]/[domain].hooks.ts`. The exception is
  generic query plumbing such as `usePaginationInfiniteQuery`.

## Helpers: `src/helpers/[name]/`

```
name/
├── index.ts     export { default } from './name';
└── name.ts
```

- Pure functions, or a small object of related functions as the default export
  (`alertModal.error`, `toaster.success`, `Api.get`).
- No React hooks inside helpers.
- A helper used by one module stays in that module's `.helpers.ts`.

## Constants: `src/constants/`

One file per topic (`apiEndpoint.ts`, `platform.ts`, `validation.ts`, `noop.ts`). Values are
`UPPER_SNAKE_CASE`; a file holding one object default-exports it (`API_ENDPOINT`).

## Types: `src/types/`

Types shared across modules (`common.ts`, `navigation.ts`, `icon.ts`), and client-side domain models
used by more than one module (`chat.ts` holds `TChatMessage`). A provider's `.types.ts` holds only its state, dispatch and context types. API payload types stay in
their `api/[domain]/[domain].types.ts`; a component needing one imports it from there.
