# Content audit, December 2026

`npm run check:content` (also run in CI) catches empty levels, broken answer keys,
repeated questions and level names, and, for grades 1 to 3, right answers that give
themselves away by their length. Grades 4 to 10 still have many of those:
`node scripts/check-content.mjs --list` names them.

## Fixed since these reports (2026-12-23)

The reports describe the curriculum as it was before these fixes. Not yet checked by a teacher.

- Wrong, impossible and double-correct answers named in the maths, English, science and computing reports.
- Code now keeps its lines, indentation and symbols; lists and symbols such as £ and ≤ are no longer stripped.
- Marking notes such as "(or ...)" removed from answers; other accepted spellings are listed in `accept`.
- Tamil: only unambiguous items (consonants with pulli, sandhi after -ஐ, a few wrong keys and definitions).

Still open: level and syllabus fit, repeated and filler levels, missing topics, weak wrong options,
and every Tamil item that needs a native speaker.

Every lesson, quiz and exam question in `src/app/data/db.json`, grades 0 to 10,
reviewed against England's National Curriculum and Cambridge stages.

These are AI review reports. A teacher has not checked them, only a few findings
were spot-checked, and the comparisons come from subject knowledge rather than
the official documents. Confirm a finding before acting on it.

| Report | Covers |
|---|---|
| [english.md](english.md) | English, grades 1-10 (Grade 3 has since been rewritten) |
| [math.md](math.md) | Maths, grades 1-10 |
| [science.md](science.md) | Science, life skills, preschool |
| [tamil.md](tamil.md) | Tamil, grades 1-10 (needs a native-speaker check) |
| [computing.md](computing.md) | Computer science and coding, grades 1-10 |

The findings describe the content as it was before the Grade 3 English rewrite.
