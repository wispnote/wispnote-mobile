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
   A tab's first screen is registered in its tab stack instead (see Tabs).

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

All three exist, as does `ListErrorContent` for the error state. `FlashList` takes the same padding
props as `ScrollView` and puts a 12 px gap between items. A list with nothing in it returns an
empty view (`ScrollView` + `ListEmptyContent`) before the list; `screens/Groups` is the example.

A list in sections (`screens/Notes`) is one flat array: a section header is an item with
`flashListType: FLASH_LIST_SECTION_KEY` (`types/list.ts`), told apart with `isSection`, and each row
is wrapped in `ListItemCard` with `isFirstItem` / `isLastItem` from `FlashList.helpers`, so a
section's rows read as one card. Such a list passes `ItemSeparatorComponent={null}`. A list with
search puts `core/BottomSearchBar` after the list and adds `BOTTOM_SEARCH_BAR_LIST_OFFSET` of space
in the list footer.

## Header

Every stack takes `DEFAULT_STACK_NAVIGATION_OPTIONS` from `theme/navigation`: a transparent header
with a centred title and no native back button. Content starts under the header.

- `ScrollView` and `BaseForm` handle that themselves: iOS insets the content, Android gets the
  header height as top padding, and the header blurs once content scrolls under it
  (`hooks/useScrollBlurHeader`).
- On Android the blur needs a target: `NavigationScreenGradientLayout` wraps each screen's content in
  `BlurTargetProvider`, and the header's blur view reads that target. A screen rendered outside that
  layout gets a tinted header with no blur.
- A screen whose root is neither handles the header itself. Chat keeps the transparent header and
  gives its inverted list a footer as tall as the header (`useHeaderHeight`), so the oldest message
  rests below it. A screen that cannot do that registers with `headerTransparent: false` and a
  `headerStyle` background.
- The back button is a header button like any other; the groups in `AppNavigation.tsx` set it for
  all their screens. A screen that must not have one clears the side: `options={renderLeftButtons([])}`.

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

- A spec has an `icon` **or** a `labelId`, never both; `{ type: 'custom', element }` wraps anything
  else; `[]` clears a side.
- `icon` is a key of `HEADER_ICONS` in `hooks/useHeaderButtons/useHeaderButtons.constants.ts`. Adding
  one takes three things: the SVG component in `components/Icons`, a PNG in three densities
  (24, 48, 72 px, black on transparent) under `assets/headerIcons` exported from
  `constants/images`, and the registry entry with its `labelId` (what a screen reader says) and
  `testID`. `backIcon`, `searchMdIcon` and `plusIcon` exist so far.
- On iOS 26 (`LIQUID_GLASS.SUPPORTED` from `constants/liquidGlass`) the specs become native
  liquid-glass header items, which is why an icon needs a PNG. Everywhere else
  `views/HeaderFallbackButtons` draws them: `IconButton variant="glass"` for an icon, `Button
  variant="glass"` for a label, and one shared `IconButtonGroup` capsule when a side holds several
  icons.
- `tintColor` on a spec is a key of `GLASS_TINT_CONTENT_COLOR` in `constants/glass`.

## Tabs

`components/BottomTabBarNavigator` is the native tab bar (`react-native-bottom-tabs`): Home · Notes ·
Sources · Groups. It is the `Dashboard` screen of the root stack.

- Each tab is a stack with **one** screen, in `BottomTabBarNavigator/views/[Name]Stack.tsx`, where
  that screen gets its translated title. Everything opened from a tab is registered in
  `AppNavigation.tsx` on the root stack, so it covers the tab bar.
- A tab's first screen calls `useTabHeaderOptions()` (`hooks/useTabHeaderOptions`), which puts the
  profile avatar on the left; pressing it opens Settings.
- Tab icons are PNGs in three densities under `assets/tabBarIcons`, listed in `TAB_BAR_ICONS`; the
  tab bar tints them. A new tab adds its route to `TBottomTabParams`, an icon, a `label.…` key and a
  `Tab.Screen`.

## Screen gradients

The soft glow at the top of a screen comes from `SCREEN_GRADIENTS` in
`screens/AppNavigation.constants.ts`, keyed by screen name:

```ts
Home: { variant: 'home', size: 'half' },
```

`NavigationScreenGradientLayout` is the `screenLayout` of every stack and draws
`DashboardBackgroundGradient` behind a listed screen. A screen never renders the gradient itself.
A `screenGradient` route param, when a screen has one, wins over the table.
The gradient only shows through a transparent screen: `ScrollView` is transparent by default, so do
not give a listed screen an opaque root. A new colour is a new variant in
`DashboardBackgroundGradient.constants.ts`.

## Navigation

- React Navigation 7: a native root stack, with the native tab bar as its first screen.
- Navigate with the typed `navigation` prop, or `useNavigation()` inside hooks and views.
- Outside React (interceptors, helpers), use the exported `navigationRef` from
  `screens/AppNavigation`.
- `AppNavigation` renders the auth group (`SignIn`, `Register`, `VerifyEmail`) or the app group
  depending on `authState.isSignedIn`. A screen never navigates across that boundary; it calls
  `authDispatch.signIn()` or `signOut()` and the navigator swaps.
- Between the two, a member who has never answered the AI permission gets only `AiPermission`
  (`useAiPermissionGate` in `AppNavigation.hooks.ts`). The answer is on the account; the device keeps
  a copy so members who answered do not wait for the request at start.

## Checklist

- [ ] Folder under the right module, with `index.ts`
- [ ] Params in `[Module]Navigation.types.ts`
- [ ] Registered in `AppNavigation.tsx` with a translated title
- [ ] No opaque root on a screen listed in `SCREEN_GRADIENTS`
- [ ] `TNavigationProps<'ScreenName'>`
- [ ] Wrapped in `ScrollView`, a form, or `FlashList`
- [ ] Loading, empty and error states handled, as views
- [ ] Logic beyond a few handlers moved to `ScreenName.hooks.ts`
