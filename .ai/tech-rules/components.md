# Writing components

How a component is written. Where its files go is in `file-structure.md`.

## Shape of a component file

```tsx
import React, { memo } from 'react';

import Box from 'components/core/Box';
import Text from 'components/core/Text';

import { TNoteItemProps } from './NoteItem.types';
import { getNoteItemTitle } from './NoteItem.helpers';

function NoteItem({ note, onPress }: TNoteItemProps) {
  function handlePress() {
    onPress?.(note);
  }

  return (
    <Box p="m" backgroundColor="backgroundElevated">
      <Text variant="textBodyBold">{getNoteItemTitle(note)}</Text>
    </Box>
  );
}

export default memo(NoteItem);
```

- `function Name(props)` declaration, then `export default`. No arrow-function components, no
  inline `export default function`.
- Props are destructured in the signature, with defaults there.
- Handlers are inner `function handleX()` declarations.
- Domain components are wrapped in `memo`. Core components are memoized when they are cheap to
  compare (`Text`, `Button`).
- `StyleSheet.create` sits below the export. See `styling.md`.

## Layers

| Layer | Folder | Knows about |
| --- | --- | --- |
| core | `components/core/` | The theme only. No domain types, no context, no API |
| Fields | `components/Fields/` | `react-hook-form` and one core input |
| Forms | `components/Forms/` | Fields, a Yup schema, `BaseForm` |
| domain | `components/[Name]/` | Domain types, enums, helpers. No API calls |
| screens | `screens/[Module]/[Screen]/` | Everything: API hooks, navigation, context |

Data flows down. A component in `components/` never calls an API hook; the screen fetches and passes
objects in.

## Rules

- **A render function for a list is typed with the list's own type**
  (`ListRenderItemInfo<TChatMessage>`), never with an inline object type.
- **A component uses `label.…` / `button.…` keys.** `screens.[screen].…` keys belong to that screen
  and its views only.
- **Text is an id.** Components take `textId`, `labelId`, `titleId` (type `TI18nId`) and render
  through `Text`. A raw string is passed as `children` only for data (a note's text, a URL).
- **Layout is `Box`.** No bare `View`. Spacing, colour and flex come from `Box` props with theme
  keys.
- **Colours are semantic keys** (`textSecondary`, `backgroundElevated`). No hex values and no
  palette names in components.
- **Sizes and variants come from maps.** A component with `size` or `variant` props resolves them
  through a map in `.constants.ts` and a function in `.helpers.ts`; the JSX has no size literals.
- **Icons are passed as component types** (`leftIcon?: FC<TIconProps>`) and rendered by the receiver
  with `width`, `height` and `iconColor` (a theme key).
- **Base + specific.** When several rows share a layout, a `…Base` component owns the layout and
  takes `left` / `right` render slots; each specific component fills them.
- **Domain components take the domain object** as one prop (`note`, `noteGroup`) and hand it back in
  callbacks: `onPress?.(note)`.
- **Variants are separate components**, not boolean flags: `NoteGroupItem`, `NoteGroupItemRadio`.
- **Loading state is a shimmer** in `views/`, exported from the same barrel:
  `export { default as NoteItemShimmer } from './views/NoteItemShimmer';`
- **Enum display data comes from enum getters** (`getLabelIdByNoteKind(kind)`), not from a `switch`
  in the component.

## Checklist

- [ ] One component, function declaration, default export
- [ ] Props type imported from `./Name.types`
- [ ] No raw UI strings; ids only
- [ ] `Box` and `Text` from `components/core`, theme keys only
- [ ] No API hook inside `components/`
- [ ] Shimmer added if the component appears in a loading list
