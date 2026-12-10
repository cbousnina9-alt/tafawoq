# Adding papers to Tafawoq (tafawoq.site)

Algerian exam papers (فروض واختبارات) with full worked solutions, from 1AP to 3AS.

## Where files go

`content/papers/<level>/<subject>/<exam|test>/<name>.html`

- Levels: `1ap`–`5ap` (primary), `1am`–`4am` (middle, BEM in 4am), `1as`–`3as` (secondary, BAC in 3as).
- Names: `t1-1`, `t1-2`… for term 1 (`t2-…`, `t3-…` for later terms). Always take the next free number;
  never overwrite an existing file.
- Look at the existing files of a folder (`ls`, `head -1` for the topics) before writing, so you do not repeat a
  topic.

## Points

- Primary (`1ap`–`5ap`): each paper totals **10**.
- Middle and secondary: each paper totals **20**.
- Every exercise's points must equal the sum of its solution's `data-pts` values (`"3×1"` style is allowed).
- Every solution must carry a marking scheme (`data-pts` on each answer). Older papers without one are upgraded
  over time.

## Thin papers (not indexed)

A paper with fewer than **100 words** (questions + solution, counted by `scripts/index-files.mjs` into
`content/resources.json` as `words`) is automatically `noindex` and left out of the sitemap (`isThin` in
`lib/content.ts`). List them with:

```bash
python3 -c "import json;[print(r['words'],r['id']) for r in sorted(json.load(open('content/resources.json')),key=lambda r:r.get('words',999)) if r.get('words',999)<100]"
```

To enrich one: keep the same file and topic, add a meaningful exercise (or deepen the existing ones), keep the total
(10 in primary), rebalance `pts`/`data-total`/`data-pts`, and aim for at least 120 words. Never pad with filler.

## Subject-page guides

`lib/subject-guides-by-level.json` holds one paragraph per `level:subject`, specific to that level and built on the
topics actually published there. When a new subject page appears, add its paragraph (60–100 words, no sentence shared
with other levels).

## School year on PDFs

`scripts/build-papers.mjs` computes the school year (September to August) and the BEM/BAC session automatically.

## How to write

Use `tools/paperlib.py` (run Python from the `tools/` folder or add it to `sys.path`):

```python
import sys; sys.path.insert(0, 'tools')
from paperlib import paper, OL, box, poem
paper('4am/math/exam/t1-7.html',
  {"title": "اختبار الفصل الأول في الرياضيات (النموذج 7) — السنة الرابعة متوسط", "duration": "ساعتان", "term": 1,
   "topics": ["...", "..."]},
  None,                       # or box([...paragraphs]) / poem(intro, [(sadr, ajz), ...]) for a reading text
  [("التمرين الأول", 3, "<p>question html</p>", [("1.5", "answer"), ("1.5", "answer")]),
   ...])
```

- `lang='fr'` or `lang='en'` for French/English papers; the text box then uses `box([...], ltr=True)`.
- Titles follow the pattern «اختبار/فرض الفصل الأول في <المادة> (النموذج N) — <المستوى>».
- Calculations typed as plain text in Arabic papers (`56 − 14 = 42`, `2 000 000 دج`) display in reverse order unless
  they are isolated: use `$...$`, or pass the HTML through `ltr_math()` from `tools/paperlib.py`.
- Content must be original, accurate and consistent with the Algerian programme for that level and term.
  Double-check every calculation and every historical date. Quote only Qur'an verses or poetry published before
  1929; no copyrighted texts.

## Check, build, publish

```bash
python3 tools/check_papers.py content/papers/<new files...>   # must print "bad 0"
npm run papers -- <level>        # once per level you touched (regenerates the PDFs)
npm run index
npm run build:static             # must succeed
git add -A && git commit -m "Add N papers: ..." && git push origin main
```

Cloudflare Pages deploys `main` automatically. Confirm with
`gh api repos/cbousnina9-alt/tafawoq/commits/<sha>/check-runs` (status `completed`, conclusion `success`). If no
check run appears after a few minutes, push an empty commit (`git commit --allow-empty -m "Trigger deploy"`).

## Deployment file limit

Cloudflare Pages accepts at most **20,000 files** per deployment. `npm run build` runs
`scripts/prune-export.mjs` after the export, which removes the duplicate `__next._full.txt` files and prints the
remaining count (each new paper adds about 17 files). If the count approaches 20,000, the deploy will fail with
"Build failed" — tell the owner rather than deleting content.

## Arabic interface only

The site is built and indexed in Arabic only (`builtLocales` in `lib/site.ts`); `/fr/*` and `/en/*` redirect to
`/ar/*`. Do not add French or English duplicates of pages. Articles go in `content/articles/` with `lang: ar`, and
their `title` and `description` must be quoted in the front matter when they contain a colon.
