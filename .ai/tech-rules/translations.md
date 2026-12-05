# Translations and UI text

## Rules

1. **All UI text is a translation id.** `TI18nId = keyof typeof en` (`src/types/common.ts`).
   Components take `textId`, `labelId`, `titleId`, `descriptionId`, `placeholderId`.
2. **Add keys only to `src/translations/en/common.json`, at the bottom.** English only for now.
3. **Keys are flat, dotted strings**: `"screens.notes.title": "Notes"`. Not nested objects.
4. **Yup messages are ids** too.
5. **No string concatenation.** Use interpolation: `"label.savedTo": "Saved to {{group}}"` with
   `<Text textId="label.savedTo" values={{ group }} />`.

## Key prefixes

| Prefix | For |
| --- | --- |
| `screens.[screen].…` | Text belonging to one screen |
| `label.…` | Reusable nouns and short labels |
| `button.…` | Button labels |
| `placeholder.…` | Input placeholders |
| `validation.…` | Form validation messages |
| `errors.…` | Error titles and descriptions |
| `modals.[modal].…` | Text belonging to one modal |

## Rendering

- In JSX: `<Text textId="…" />`. It renders through `<Trans>`, so `values` and `components` work.
- Where a string is required (navigation titles, accessibility labels): `const { t } = useTranslation()`.

## Backend error messages

`TCommonResponse.errorMessage` is typed `TI18nId` and is passed straight to the UI
(`alertModal.error({ titleId: error.data.errorMessage })`). If the message is a key in
`common.json`, its translation shows; if not, i18next returns the key itself, so the backend's text
shows as it arrived. To translate a backend message later, add it as a key.

`configs/i18n.ts` sets `keySeparator: false` and `nsSeparator: false` so a backend sentence with a
dot or colon is not split.
