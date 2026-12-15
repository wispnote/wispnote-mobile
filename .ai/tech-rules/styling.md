# Styling

`@shopify/restyle`. **Prefer `Box` props; use `StyleSheet.create()` only for what `Box` cannot
express.**

## Use `Box` props for

Layout (`flexDirection`, `justifyContent`, `alignItems`, `gap`), spacing (`p`, `px`, `mt`…),
colours (`backgroundColor`, `borderColor`), borders and radius, standard positioning.

```tsx
// Wrong
const styles = StyleSheet.create({
  container: { flexDirection: 'row', padding: 16, backgroundColor: '#fff' },
});

// Right
<Box flexDirection="row" p="m" backgroundColor="backgroundPrimary">
```

## Use `StyleSheet` for

- Image properties: `objectFit`, `resizeMode`, percentage sizes
- Precise absolute positioning: `top: 8`, `right: '-12%'`, `zIndex`
- Styles on non-Restyle elements: `Pressable`, `GestureHandlerRootView`, `KeyboardStickyView`

When a `StyleSheet` needs a spacing value, import it: `paddingHorizontal: spacing.m`.

## Placement

At the bottom of the file, after the export:

```tsx
export default ComponentName;

const styles = StyleSheet.create({
  fitButton: {
    alignSelf: 'flex-start',
  },
});
```

## Theme keys

- Spacing: `none 0`, `xxs 2`, `xs 4`, `s 8`, `sm 12`, `m 16`, `ml 20`, `l 24`, `xl 32`, `xxl 40`.
- Text variants: `titleHero` (one large number, as on Home), `titleSection`, `titleSubsection`,
  `textBodyBold`, `textBody`, `textQuote`
  (a highlighted passage, in a serif), `textBodySubBold`,
  `textBodySub`, `textBodySmallBold`, `textBodySmall`, `caption`.
- Colours: the keys of `TThemeColorKey` in `src/theme/theme.types.ts`. There are three palettes
  (Graphite, Linen, Ink & Alabaster), each light and dark, in `src/theme/palettes/`, mirroring the
  desktop's palettes, except `textLink`, which is blue here. Add a colour by adding the key to the
  type and to the light **and** dark section of **every** palette file. The user picks palette and theme in Settings; `ThemeProvider`
  keeps the choice on the device.
- Glass surfaces (header buttons, the header avatar) are `GlassView` from `components/core/GlassView`:
  native liquid glass on iOS 26, a translucent `glassFallbackFill` view elsewhere. It takes `Box`
  props. Do not build a translucent surface out of a `Box` with an rgba colour.

No inline `style={{…}}` objects with colours or spacing numbers.
