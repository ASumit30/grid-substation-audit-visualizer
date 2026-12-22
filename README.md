# Grid Substation Audit Visualizer  

a half‑baked, browser‑only dashboard that pretends to turn endless excel audit sheets into “interactive” charts. because why would anyone actually read a spreadsheet when you can stare at a donut chart that tells you nothing?

## what even is this

it’s basically a glorified file‑picker that reads `.xlsx`/`.xls`/`.csv` in the **client**, then spits out a handful of Chart.js doughnuts, a radar that looks like a pizza, and a PWA‑ish offline mode that only works after you’ve visited the site once. built with vanilla js, a sprinkle of SheetJS, and a dash of “we let AI write most of the code”.

> disclaimer: this isn’t an official product, it’s just a hobby project that someone thought was worth documenting. don’t sue us if it blows up your power grid.

## features (aka “nice-to‑have nonsense”)

- drag‑and‑drop or click‑to‑upload your audit files (because typing a path is too mainstream)
- hop between worksheets in multi‑sheet workbooks – if you can figure out which tab actually has data
- a separate dashboard per substation, each with the same generic totals and status counts (OK, Issue, Review, N/A) – because naming things is hard
- doughnut, gauge, radar, and bar charts that look impressive on a demo but are useless for real analysis
- a search box that filters the table by status – you can finally find that one “Issue” you missed in the 300‑row nightmare
- install as a PWA, which essentially means the browser will cache the same three files forever
- zero backend, because who needs a server when you’ve already wasted enough time on the front end?

## how to run it locally (yes, you actually have to)

the app is just static files, so spin up any dumb http server. the original author used python, so we’ll keep that for nostalgia’s sake:

```bash
python3 -m http.server 8000
```

then point your browser at <http://localhost:8000>. you need a real origin (localhost or https) otherwise the service‑worker will throw a tantrum.

## expected spreadsheet layout (read the docs, not the code)

the parser is hard‑coded to look for a header row where substation names start in column **C**, the audit item title lives in column **B**, and everything from **C** onward is just remarks. if your sheet deviates even a smidge, you’ll have to hack the parser yourself – good luck with that.

## classification limitation (spoiler: it’s terrible)

remarks are classified by a set of keyword heuristics. fancy phrasing, numbers, or anything that isn’t “ok”/“issue”/… will probably get the wrong label. the resulting “compliance” numbers are meant as a *suggestion*, not a certified engineering verdict. double‑check the original workbook, unless you enjoy guessing.

## data & privacy (or how not to leak everything)

- no real audit workbooks are shipped – you’ll have to provide your own misery
- `.xlsx`, `.xls`, `.csv` files are ignored by git (thanks, `.gitignore`)
- don’t commit any sensitive data, credentials, or screenshots; the app runs **entirely in the browser**, so whatever you load stays on your machine (unless you’re a glutton for sharing)

## author

**A Sumit Ranjan ** – apparently believes email is still a thing: <sumitworkcode@gmail.com>  

that's it. if you actually find this useful, congratulations, you’ve just wasted less time than most. if not, well, there’s always the original spreadsheet.