# WispNote Mobile

## App summary

Companion app and share target for WispNote (iOS + Android): save a link or highlight from any app's
share sheet, then browse, search and group notes. Bare React Native 0.88 + Expo 58 modules,
TypeScript, Yarn 4. `ios/` and `android/` are committed and edited by hand; do not run
`expo prebuild --clean`.

The backend is [wispnote/wispnote](https://github.com/wispnote/wispnote) (`apps/backend`).

## Folder structure

```
src/
├── App.tsx         providers and root navigation
├── api/            one folder per backend domain (requests, queries, hooks, types)
├── components/
│   ├── core/       primitives: Box, Text, …
│   ├── Fields/     react-hook-form wrappers around core inputs
│   ├── Forms/      whole forms
│   ├── Icons/      one SVG component per icon
│   └── [Name]/     domain components
├── configs/        i18n, queryClient, requestConfig
├── constants/      apiEndpoint, platform, noop, …
├── context/        [Feature]Provider/ (client state only)
├── enums/
├── helpers/        one folder per helper
├── hooks/          one folder per shared hook
├── modals/         custom bottom-sheet modals
├── screens/        [Module]/[Screen]/ + AppNavigation
├── theme/          Restyle theme, Linen palette
├── translations/   en/common.json
└── types/          shared types
```

## Rules (how code must be written)

Read the matching file before writing or changing code.

| File                                  | When to read                                                                               |
| ------------------------------------- | ------------------------------------------------------------------------------------------ |
| `.ai/tech-rules/file-structure.md`    | **Always.** Which file each kind of code goes in, one component per file, `views/`, naming |
| `.ai/tech-rules/import-order.md`      | **Always.** Import grouping in every `.ts` / `.tsx` file                                   |
| `.ai/tech-rules/components.md`        | Writing or changing any component                                                          |
| `.ai/tech-rules/styling.md`           | `Box` props versus `StyleSheet`, theme keys                                                |
| `.ai/tech-rules/screens.md`           | Adding a screen, navigation params, header buttons                                         |
| `.ai/tech-rules/api-patterns.md`      | Any API call: requests, query keys, hooks, errors                                          |
| `.ai/tech-rules/forms.md`             | Forms, fields, validation                                                                  |
| `.ai/tech-rules/enums.md`             | Creating or changing an enum                                                               |
| `.ai/tech-rules/translations.md`      | Any UI text, translation keys, backend error messages                                      |
| `.ai/tech-rules/modals.md`            | Alerts, confirmations, custom modals, toasts                                               |
| `.ai/tech-rules/state.md`             | Context providers, where state lives, sign-out cleanup                                     |
| `.ai/tech-rules/hooks-and-helpers.md` | Shared hooks, helpers, constants, shared types                                             |
| `.ai/tech-rules/ai-rules.md`          | Adding or changing these rules                                                             |

## Key conventions

- **Files**: types in `Name.types.ts`, constants in `Name.constants.ts`, pure functions in
  `Name.helpers.ts`, module-local hooks in `Name.hooks.ts`. Nothing but the component in `Name.tsx`.
- **One component per file.** Sub-components go in the parent's `views/` folder, one file each.
- **Screens**: logic beyond a few handlers moves to `ScreenName.hooks.ts`; loading, empty and error
  states are views.
- **Barrels**: every module is a folder with `index.ts`.
- **Types**: `T` prefix (`TNoteItemProps`). **Constants**: `UPPER_SNAKE_CASE`.
- **Components**: `function Name()` declaration + `export default`; domain components in `memo`.
- **Imports**: absolute from `src` (`components/core/Box`). A new top-level folder under `src` must
  be added to `paths` in `tsconfig.json`.
- **Import order**: React → third party → blank → `components/…` → `modals/…` → blank → other
  internal → blank → relative.
- **Text**: always a translation id (`TI18nId`): `textId`, `labelId`, `titleId`. New keys at the
  bottom of `src/translations/en/common.json`. A backend `errorMessage` is passed as an id and
  renders as it arrives when no key matches.
- **Styling**: `Box` props with theme keys; `StyleSheet.create` only for what `Box` cannot express,
  at the bottom of the file. Semantic colour keys only, no hex values.
- **API**: `src/api/[domain]/` with `.requests.ts`, `.queries.ts`, `.hooks.ts`, `.types.ts`; `index.ts`
  exports hooks only. Mutations use `mutate` with callbacks; `mutateAsync` only through
  `mutateAsyncPromise`.
- **State**: server data in the TanStack Query cache, never in context. Context is for client state,
  with the `{ featureState, featureDispatch }` shape.
- **Navigation**: transparent headers from `theme/navigation`; header buttons only through
  `useHeaderButtons()`; native tabs in `components/BottomTabBarNavigator`; a screen's background
  gradient is an entry in `SCREEN_GRADIENTS` (`screens/AppNavigation.constants.ts`).
- **Enums**: explicit values, default export, private `MAP`, `get[Property]By[EnumName]` getters.
- **Env**: `react-native-config`, files `.env.<name>`, typed in `env.d.ts`. The key `ENV` is refused
  by the Expo CLI; the app uses `APP_ENV`.

## Before writing code

1. **Always**: `file-structure.md` and `import-order.md`.
2. **Component work** → `components.md` + `styling.md`
3. **Screen work** → `screens.md` + `components.md`
4. **API work** → `api-patterns.md`
5. **Form work** → `forms.md`
6. **Text of any kind** → `translations.md`
7. **Modal or toast** → `modals.md`
8. **Provider or shared state** → `state.md`
9. **Shared hook, helper or constant** → `hooks-and-helpers.md`
10. **Enum** → `enums.md`
11. **New dependency** → `npx expo install <pkg>`

The rules mention one piece not built yet (`AlertModal`). Build it when it is first needed instead of
working around its absence.

## Commands

- `yarn ios` / `yarn android` — build and run a development build (uses `.env.development`)
- `yarn ios:archive` — Release archive for the App Store against production (needs `.env.production`)
- `yarn ios:upload` — upload that archive to App Store Connect; raise `CURRENT_PROJECT_VERSION` before each new archive
- `yarn start` — Metro for an installed development build
- `yarn lint` — `tsc --noEmit` then ESLint with zero warnings allowed
- `yarn pretty` — Prettier over `src`
- `npx expo install <pkg>` — add a dependency at the version Expo 58 expects

Android builds need JDK 17 or 21 (`JAVA_HOME`), not the newer default JDK. iOS builds need Xcode 26.

Run `yarn lint` before calling any change done.
