# Grid Substation Audit Visualizer

A browser-based dashboard for turning System & Protection Audit spreadsheets into interactive, substation-wise visual summaries.

**Live application:** https://systemauditinfo.netlify.app

## Project context

Developed to support the data-visualization needs of an electrical engineering professional working with audit data associated with the **Extra High Tension (O&M) Circle, Jeypore, Odisha**. The application makes large audit spreadsheets easier to explore through summary metrics, charts, search, and status filters.

The project was built using an **AI-assisted development workflow**, with the author directing the requirements and iteratively refining the application.

> This repository documents an independent software project. It should not be interpreted as an official product, endorsement, or formal deployment by the organization unless separately confirmed.

## Features

- Upload Excel (`.xlsx`, `.xls`) and CSV files using file selection or drag and drop.
- Switch between worksheets in multi-sheet Excel workbooks.
- View a separate dashboard for each grid substation.
- Review totals and status counts for OK, Issue, Review, and N/A records.
- Explore doughnut, compliance gauge, category radar, and detail bar charts.
- Search audit items and filter the table by status.
- Install the application as a Progressive Web App (PWA), with service-worker caching for offline use after assets have been cached.
- Parse spreadsheet files in the browser; this codebase does not include an application backend.

## Technology

- HTML5, CSS3, vanilla JavaScript
- [SheetJS](https://sheetjs.com/) for Excel parsing
- [Chart.js](https://www.chartjs.org/) for visualizations
- Web App Manifest and Service Worker for PWA support
- [Netlify](https://www.netlify.com/) for hosting

## Run locally

The project is a static web application. From the project directory, start a local static server:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000> in your browser. A local server is recommended because service workers require an appropriate origin (such as `localhost` or HTTPS).

## Expected spreadsheet layout

The parser expects a worksheet with:

- A grid-substation header row, with substation names starting from column C.
- Column B containing the audit item title.
- Columns C onward containing remarks for each substation.

The parser attempts to detect the header row near the top of the worksheet. Workbooks with a different layout may need parser adjustments.

## Classification limitation

Audit remarks are classified using keyword-based rules. Unusual phrasing, context, or numeric values may be classified incorrectly. The resulting labels and compliance visualization are decision-support aids only; they are **not an engineering inspection, protection assessment, or certified compliance determination**. Verify the original audit remarks before relying on a result.

## Data and privacy

- Real operational audit workbooks are not included in this repository.
- Spreadsheet files (`.xlsx`, `.xls`, `.csv`) are excluded by `.gitignore`.
- Do not commit operationally sensitive spreadsheets, personal data, credentials, or screenshots containing confidential information.
- The application processes selected files in the browser; avoid sharing the original workbook publicly.

## Author

**A. Sumit Ranjan**  
Contact: <sumitworkcode@gmail.com>
