# .ai

Context for people and agents working on WispNote Mobile. `CLAUDE.md` at the repo root is the entry
point and says when to read each file.

## tech-rules/ — how code must be written

| File | Covers |
| --- | --- |
| `file-structure.md` | Module folders, which file each kind of code goes in, one component per file, `views/`, naming |
| `import-order.md` | Import grouping |
| `components.md` | Component shape, layers, core / domain rules |
| `styling.md` | `Box` props versus `StyleSheet`, theme keys |
| `screens.md` | Creating a screen, navigation params, header buttons |
| `api-patterns.md` | axios client, query client, `src/api/[domain]` modules, errors |
| `forms.md` | `useForm`, schemas, Fields, `BaseForm` |
| `enums.md` | Enum file layout, `MAP` and getters |
| `translations.md` | `TI18nId`, key naming, backend error messages |
| `modals.md` | AlertModal, PopconfirmModal, custom modals, Toaster |
| `state.md` | Where state lives, provider pattern, sign-out cleanup |
| `hooks-and-helpers.md` | Shared hooks, helpers, constants, shared types |
| `ai-rules.md` | How to change these rules |

## analysis/ and docs/ — local only (gitignored)

Research notes, planning docs and drafts. They stay on the author's machine.
