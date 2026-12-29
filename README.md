# Grid Substation Audit Visualizer

Browser-only dashboard for reviewing CSV, XLS and XLSX audit records, with per-substation counts, charts, searchable remarks, and optional PWA installation.

## Input format

- Put an explicit audit-item heading (e.g. **Audit Item** or **Parameter**) in column B, and station names in column C onward. A header with named grid/substation columns is also accepted.
- Each subsequent row is an audit item. Use **Section ...** or **Category ...** for an explicit section-heading row with no remarks. Unmarked blank remarks remain Review.
- One or more station columns are supported. Duplicate station names include the column number.
- The browser accepts files up to 25 MB; CSV supports quoted fields, embedded newlines, escaped quotes and UTF-8 BOM. Invalid/empty uploads do not retain previous results.

## Status semantics

- OK: explicit positive remarks (e.g. OK, Passed, Compliant).
- Issue: explicit negative remarks (e.g. Not OK, Not available).
- Review: absent, ambiguous, mixed, unvalidated numeric readings, and context-dependent yes/no.
- N/A: explicitly marked not applicable.
- OK Share is the proportion of applicable records labelled OK, not a health, safety or compliance score.

**This is a hobby data visualizer, not a certified engineering audit or safety determination.** Review the original evidence and apply authorized station-specific thresholds independently. Do not treat labels as approval to operate equipment.

## Run locally

```bash
python3 -m http.server 8000
```

Open http://localhost:8000. CSV still works if chart or spreadsheet libraries fail. Offline availability depends on previously cached assets; if the spreadsheet library is unavailable, reconnect or use CSV.

## Regression checks

```bash
node regression.cjs
```

The synthetic tests exercise the page script in a minimal DOM harness: classification, CSV parsing, counts, filters, import reset, filename escaping, and stale upload protection. Real Excel, chart rendering, mobile layout and PWA installation still need browser verification.

## Privacy

Files are parsed in the browser; there is no upload backend. The page loads pinned third-party libraries and fonts over the network. Do not commit sensitive workbooks, screenshots or credentials.

Author: **A Sumit Ranjan** · sumitworkcode@gmail.com

## Tracing records

The table shows 100 checks per page. Search and status filters apply to the table. The cards and charts summarize the entire selected station. Source row refers to the worksheet row or CSV record, counting a quoted multiline field as part of one record. Rows beginning with Note: in column B are excluded.

Imports stop if there are no checks, a remark has no item title, or a populated station column has no name. Excel uses underlying values so a custom display format cannot turn a numeric reading into an explicit OK. Dates and numbers may look different from Excel.
