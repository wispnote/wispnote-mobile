# Creating a screen

## Steps

1. **Folder**: `src/screens/[Module]/[ScreenName]/` with `ScreenName.tsx` and `index.ts`
   (`export { default } from './ScreenName';`). The module's own main screen is the exception and
   sits in the module folder itself: `screens/Home/Home.tsx` with `screens/Home/index.ts`. Add `.types.ts`, `.constants.ts`, `.helpers.ts`,
   `.hooks.ts` and `views/` as the screen needs them (`file-structure.md`).
2. **Params**: add the screen to `T[Module]ScreensParams` in
   `src/screens/[Module]/[Module]Navigation.types.ts`. Use `undefined` when it takes none. A new
   module's params type is intersected into `TRootStackParams` in `screens/AppNavigation.types.ts`.
3. **Register** it in `src/screens/AppNavigation.tsx`: import from `screens/[Module]/[ScreenName]`
   and add a `<RootStack.Screen>` in that module's group. The title is a translation:
   `options={{ title: t('screens.notes.title') }}`.

## The component

```tsx
function NoteDetail({ navigation, route: { params } }: TNavigationProps<'NoteDetail'>) {
  const { data, isLoading, isError, getNoteDetail } = useNoteDetail({
    options: { noteId: params.noteId },
  });

  if (isLoading) {
    return <NoteDetailLoading />;
  }

  if (isError) {
    return <ListErrorContent titleId="errors.unexpectedError" />;
  }

  return <ScrollView>{/* … */}</ScrollView>;
}

export default NoteDetail;
```

- Props are `TNavigationProps<'ScreenName'>` from `screens/AppNavigation.types`. A screen that uses
  neither `navigation` nor `route` declares no parameter at all (`function SignIn() {`), not an
  unused `_`.
- Early returns for loading and error, then the content.
- Header options that depend on state are set in `useLayoutEffect` with `navigation.setOptions`.
- The root element is one of the three wrappers:

| Content | Wrapper |
| --- | --- |
| Static or mixed content | `ScrollView` from `components/ScrollView` |
| A form | A form component built on `BaseForm` |
| A list | `FlashList` from `components/FlashList` |

`ScrollView` already applies `paddingHorizontal="m"` and `paddingTop="m"`; do not add them again on
its child.

`ScrollView` and `BaseForm` exist. Not in this repo yet: the `FlashList` wrapper and
`ListErrorContent`. Build each the first time a screen needs it, rather than using the
raw library component in a screen.

## Header buttons

Screens never set `headerLeft` / `headerRight` directly; everything goes through
`useHeaderButtons()`:

```tsx
const { renderRightButtons } = useHeaderButtons();

useLayoutEffect(() => {
  navigation.setOptions(
    renderRightButtons([{ type: 'button', icon: 'filterLinesIcon', onPress: openFilters }])
  );
}, []);
```

A spec has an `icon` **or** a `labelId`, never both; `{ type: 'custom', element }` wraps anything
else; `[]` clears a side.

This repo has a first, smaller version of the hook (`hooks/useHeaderButtons`): a button spec is
`{ type: 'button', icon: <Icon component>, onPress, accessibilityLabel }`, rendered through
`components/Navigation/NavigationHeaderButtons` as classic `headerLeft` / `headerRight`. It has no
`labelId` buttons, no `HEADER_ICONS` registry and no native iOS 26 items yet. `Chat.hooks.tsx` is
the example.

## Navigation

- React Navigation 7, native stack. Tabs, when added, are native (`react-native-bottom-tabs`):
  Notes · Groups · Settings.
- Navigate with the typed `navigation` prop, or `useNavigation()` inside hooks and views.
- Outside React (interceptors, helpers), use the exported `navigationRef` from
  `screens/AppNavigation`.
- `AppNavigation` renders the auth group (`SignIn`, `Register`, `VerifyEmail`) or the app group
  depending on `authState.isSignedIn`. A screen never navigates across that boundary; it calls
  `authDispatch.signIn()` or `signOut()` and the navigator swaps.

## Checklist

- [ ] Folder under the right module, with `index.ts`
- [ ] Params in `[Module]Navigation.types.ts`
- [ ] Registered in `AppNavigation.tsx` with a translated title
- [ ] `TNavigationProps<'ScreenName'>`
- [ ] Wrapped in `ScrollView`, a form, or `FlashList`
- [ ] Loading, empty and error states handled, as views
- [ ] Logic beyond a few handlers moved to `ScreenName.hooks.ts`
