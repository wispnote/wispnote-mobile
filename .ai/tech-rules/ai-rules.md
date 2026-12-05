# Maintaining these rules

| Location | Holds |
| --- | --- |
| `CLAUDE.md` | Always-loaded summary: structure, key conventions, the tables pointing here |
| `.ai/tech-rules/*.md` | How code must be written. One topic per file |
| `.ai/analysis/`, `.ai/docs/` | Research and planning notes. Gitignored |
| `CLAUDE.local.md` | Personal, machine-local rules. Gitignored |

- A short convention that always applies: add it to **Key conventions** in `CLAUDE.md`.
- A detailed convention: add or extend a file in `tech-rules/`, and add a row to the Rules table in
  `CLAUDE.md`.
- File names are kebab-case and describe the topic.
- Rules describe this repo. When a rule refers to something not built yet, it says so; remove the
  note when the thing exists.
- When a rule is a deliberate choice between two ways of doing something, say which was picked and
  why, in the rule file itself.
- Rules describe this repo only. They never point at files, paths or projects outside it.
