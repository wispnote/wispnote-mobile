# Import order

Applies to every `.ts` and `.tsx` file.

1. **React** — `react`, then React-related packages
2. **Third-party** packages
3. _blank line_
4. **Components** — `components/…`
5. **Modals** — `modals/…`
6. _blank line_
7. **Other internal** — `api`, `types`, `hooks`, `helpers`, `context`, `constants`, `enums`,
   `screens`, `configs`, `translations`, `theme`, `App` (any order within the group)
8. _blank line_
9. **Relative** — `./` first, then `../`

```tsx
import React, { useLayoutEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';

import FlashList from 'components/FlashList';
import NoteItem from 'components/NoteItem';
import Box from 'components/core/Box';

import NoteGroupSelectModal from 'modals/NoteGroupSelectModal';

import { useNotes } from 'api/notes';
import { TNavigationProps } from 'screens/AppNavigation.types';
import { TNote } from 'api/notes/notes.types';

import NotesLoading from './views/NotesLoading';
import { useHandleNotePress } from './Notes.hooks';
```

- Blank lines separate the groups; none inside a group.
- Alphabetical order inside a group is not required.
- Side-effect imports (`import 'configs/i18n';`) go last among internal imports.
- Internal imports are absolute from `src`. Relative imports are for siblings and `views/` only;
  a view may reach its parent's files with `../`, never `../../`.
- Side-effect imports in `App.tsx` form their own last block, after a blank line.
