# Syllabus sources

`sources.json` lists the official pages the site says its lessons are informed
by. Once a month GitHub checks them and opens an issue, "Syllabus sources need a
look", when a page changed or could not be read. It does not compare the
lessons themselves: a person reads the change and decides what to update.

After looking at a change, record it as seen and commit the file:

```bash
node scripts/check-syllabus.mjs --accept
```

To run the check by hand: **GitHub > Actions > Syllabus check > Run workflow**.

- A `page` source is compared by the documents it links to, or by its text if it
  links none. A redesign of the page can therefore look like a change.
- A `manual` source is never fetched, only listed. Open it yourself now and
  then: Sri Lanka's NIE syllabus page is one, as it refuses automated requests.
- Also named in the syllabus guides but not watched: CEFR, US Common Core,
  CBSE Tamil, Malaysia's Tamil-medium curriculum and Ennum Ezhuthum.
- GitHub pauses scheduled jobs in a public repository after 60 days without any
  activity. Re-enable it on the Actions tab if that happens.

## Content review

- [grade3-english-review.md](grade3-english-review.md): every Grade 3 English
  unit on one page, for a teacher to approve.
- [audit/](audit/README.md): AI review of all grades and subjects.
