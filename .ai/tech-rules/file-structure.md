# File and folder structure

The rule every other rule builds on. No exceptions.

## The three hard rules

1. **Every module is a folder** with an `index.ts` barrel. Nothing is imported from a file path that
   skips the barrel, except types (`components/core/Button/Button.types`) and sibling files.
2. **Each kind of code has its own file.** Types go in `Name.types.ts`, constants in
   `Name.constants.ts`, pure functions in `Name.helpers.ts`, hooks in `Name.hooks.ts`. The `.tsx`
   file holds the component and nothing else.
3. **One component per file.** A file never defines a second component, not even a three-line one.
   A sub-component used only by its parent goes in the parent's `views/` folder, one file each.

## What goes in which file

| File | Holds | Never holds |
| --- | --- | --- |
| `Name.tsx` | The one component, its handlers, and a `StyleSheet.create` at the bottom if needed | Type declarations, constant tables, a second component |
| `Name.types.ts` | Props type (`TNameProps`), form data type, any local type | Runtime values |
| `Name.constants.ts` | `UPPER_SNAKE_CASE` values: size and variant maps, Yup schemas, static lists, animation configs | Functions with logic |
| `Name.helpers.ts` | Pure functions: formatting, mapping, style resolution. `.tsx` if they return JSX | Hooks, state |
| `Name.hooks.ts` | Hooks used only by this module | Hooks shared across modules (those live in `src/hooks/`) |
| `views/Part.tsx` | One sub-component: a section, a row, a loading or empty state | Anything used outside the parent |
| `index.ts` | `export { default } from './Name';` plus named extras such as shimmers | Logic |

Rules of thumb:

- A type used by one file still goes in `.types.ts`. Inline `type Props = {…}` in a `.tsx` is a
  violation.
- A literal used once inside JSX (a `gap="s"`, a `numberOfLines={2}`) stays inline. A value with a
  name, a table, or anything reused goes in `.constants.ts`.
- Sub-component props types go in the **parent's** `.types.ts`, not in a file next to the view. The
  view imports them with `'../Parent.types'`; that is the one accepted `../` import.
- A helper or hook folder follows the same split: a named constant in `helpers/name/name.ts` moves
  to `name.constants.ts`.
- **A piece of UI used by one screen is a view of that screen**, however large: its file goes in
  the screen's `views/`, its props in the screen's `.types.ts`, its constants in the screen's
  `.constants.ts`. Views are flat; a view's own sub-parts are sibling files in the same `views/`
  folder (`ChatMessage.tsx`, `ChatMessageFooter.tsx`, `ChatMessageText.tsx`). `screens/Chat` is the
  example.
- It moves to `src/components/` only when a second screen needs it (`ChatPreviewItem`, shown on
  Home).

## Module patterns

| Module | Location | Required | Optional |
| --- | --- | --- | --- |
| Screen | `src/screens/[Module]/[Screen]/` (a module's own main screen sits directly in the module folder: `screens/Home/Home.tsx`) | `index.ts`, `Screen.tsx` | `.types.ts`, `.constants.ts`, `.helpers.ts`, `.hooks.ts`, `views/` |
| Core component | `src/components/core/[Name]/` | `index.ts`, `Name.tsx`, `Name.types.ts` | `.constants.ts`, `.helpers.tsx`, `views/` |
| Domain component | `src/components/[Name]/` | `index.ts`, `Name.tsx`, `Name.types.ts` | `.constants.ts`, `.helpers.ts`, `views/` |
| Field | `src/components/Fields/[FieldName]/` | `index.ts`, `FieldName.tsx`, `FieldName.types.ts` | — |
| Form | `src/components/Forms/[FormName]/` | `index.ts`, `FormName.tsx`, `FormName.types.ts`, `FormName.constants.ts` | `.hooks.ts` |
| Modal | `src/modals/[Name]Modal/` | `index.ts`, `NameModal.tsx`, `NameModal.types.ts` | `.constants.ts`, `views/` |
| Icon | `src/components/Icons/views/[Name]Icon.tsx` | the file, plus a line in `Icons/index.ts` | — |
| Hook | `src/hooks/[useName]/` | `index.ts`, `useName.ts`, `useName.types.ts` | `.constants.ts` |
| Helper | `src/helpers/[name]/` | `index.ts`, `name.ts` | `name.types.ts`, `name.constants.ts` |
| Provider | `src/context/[Feature]Provider/` | `index.ts`, `FeatureProvider.tsx`, `.types.ts`, `.constants.ts` | — |
| Enum | `src/enums/[Name].ts` | the file | — |
| API domain | `src/api/[domain]/` | `index.ts`, `.requests.ts`, `.queries.ts`, `.hooks.ts`, `.types.ts` | — |

A provider file exports the provider as default and its `use[Feature]Context` hook as a named
export from the same file. That is the one place a `.tsx` has two exports, and the hook is not a
component.

## Screens and business logic

A screen file should read as layout plus a few handlers. When a screen carries real logic (a
mutation with its success and error flow, derived list data, a multi-step handler), move it into
`ScreenName.hooks.ts` as one or more `use…` hooks that return what the screen renders and calls:

```ts
// NoteDetail.hooks.ts
function useHandleDeleteNote({ noteId }: TUseHandleDeleteNoteParams) {
  const navigation = useNavigation();
  const { deleteNote, isPending: isDeleting } = useDeleteNote({ onSuccess: handleDeleteSuccess });

  function handleDeleteSuccess() {
    navigation.goBack();
  }

  function handleDeletePressed() {
    // confirm, then deleteNote({ noteId })
  }

  return { handleDeletePressed, isDeleting };
}

export default useHandleDeleteNote;
```

A `.hooks` file is `.ts`, and `.tsx` only if it contains JSX. A file with one hook default-exports it; a file with several uses named exports. A screen with one
query and one `navigate` call does not need a hooks file.

Loading, empty and error states of a screen are views: `views/NotesLoading.tsx`,
`views/NotesEmpty.tsx`.

## Naming

| Thing | Convention | Example |
| --- | --- | --- |
| Type | `T` prefix, PascalCase | `TNoteItemProps`, `TSignInFormData` |
| Component, screen, enum | PascalCase, folder and file share the name | `NoteItem/NoteItem.tsx` |
| Hook | `use` prefix, camelCase | `useHandleDeleteNote` |
| Helper | camelCase, folder and file share the name | `replaceUrlParams/replaceUrlParams.ts` |
| Constant | `UPPER_SNAKE_CASE` | `FORM_VALIDATION_SCHEMA`, `BUTTON_SIZE_MAP` |
| Event handler | `handle` + what happened | `handlePress`, `handleDeletePressed`, `handleSubmit` |
| Callback prop | `on` + event | `onPress`, `onSubmit`, `onDelete` |
| Translation prop | ends in `Id` | `textId`, `labelId`, `titleId`, `placeholderId` |
| Shimmer | component name + `Shimmer`, in `views/` | `views/NoteItemShimmer.tsx` |
| Screen params | `T[Module]ScreensParams` in `[Module]Navigation.types.ts` | `TNotesScreensParams` |

## Checklist

- [ ] New module is a folder with `index.ts`
- [ ] No type declared in a `.tsx` file
- [ ] No named constant or schema declared in a `.tsx` file
- [ ] Exactly one component in each `.tsx` file
- [ ] Sub-components are in `views/`, one per file
- [ ] Screen logic beyond a few handlers is in `ScreenName.hooks.ts`
- [ ] A new top-level folder under `src` was added to `paths` in `tsconfig.json`
