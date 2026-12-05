# Enums

One file per enum in `src/enums/`, in this order:

1. **Enum** — PascalCase name, `UPPER_SNAKE_CASE` members, explicit string values
2. **`MAP`** (optional, not exported) — `Record<EnumName, {…}>` with bracket keys
3. **Getters** — `get[Property]By[EnumName]`, always with a `??` fallback
4. **Predicates** (optional) — `is[EnumName][Condition]`
5. **Default export** of the enum

```ts
import { TI18nId } from 'types/common';

enum NoteKind {
  NOTE = 'NOTE',
  HIGHLIGHT = 'HIGHLIGHT',
}

const MAP: Record<NoteKind, { labelId: TI18nId }> = {
  [NoteKind.NOTE]: {
    labelId: 'label.note',
  },
  [NoteKind.HIGHLIGHT]: {
    labelId: 'label.highlight',
  },
};

export function getLabelIdByNoteKind(kind: NoteKind): TI18nId {
  return MAP[kind]?.labelId ?? 'label.note';
}

export default NoteKind;
```

- Values match the backend's strings exactly. Mirror the desktop's `shared/enums` (`NoteKind`,
  `SourceKind`, `EnrichmentStatus`).
- **Backend error codes are not an enum.** They live in one object,
  `ERROR_CODES`, default-exported from `constants/errorCodes.ts`, and compare with
  `error.data.errorCode === ERROR_CODES.EMAIL_NOT_VERIFIED`. The desktop's `ApiErrorCode` enum is not
  copied.
- Display data for an enum value (label, icon, colour) lives in its `MAP`, not in components.
- No union-of-string-literal types for backend values; use an enum.
