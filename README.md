# Cypress Reports Scripts

This project uses Cypress with Mochawesome JSON output, then merges and generates a final HTML report.

## Prerequisites

- Install dependencies:

```bash
npm install
```

## NPM Scripts

### `npm run cy:open`
Runs Cypress in interactive mode:

```bash
cypress open
```

Use this for local debugging and running tests manually in the Cypress UI.

### `npm run cy:run`
Runs Cypress in headless mode:

```bash
cypress run
```

This generates:
- split Mochawesome JSON files in `cypress/output/reports/split`
- screenshots in `cypress/output/screenshots` (for failed tests)
- videos in `cypress/output/videos`

### `npm run merge-reports`
Merges all split Mochawesome JSON reports into one file:

```bash
mochawesome-merge cypress/output/reports/split/*.json -o cypress/output/reports/finalreport/mochawesome-grouped.json
```

Output file:
- `cypress/output/reports/finalreport/mochawesome-grouped.json`

### `npm run prepare-report-assets`
Runs a Node helper script:

```bash
node cypress/support/scripts/prepare-mochawesome-assets.js
```

What it does:
- recreates `cypress/output/reports/finalreport/resources`
- copies screenshots from `cypress/output/screenshots` into `resources/<spec-folder>/`
- sanitizes screenshot filenames (removes invalid characters, normalizes underscores)
- copies `.mp4` videos from `cypress/output/videos` into `resources/videos`
- skips video files containing `compressed` in the filename

### `npm run cleanup-report-assets`
Runs a Node helper script:

```bash
node cypress/support/scripts/cleanup-report-assets.js
```

What it does:
- removes `cypress/output/reports/split`
- removes `cypress/output/screenshots`
- removes `cypress/output/videos`

This keeps only final report artifacts after report generation.

### `npm run generate-report`
Runs the complete report generation chain:

```bash
npm run prepare-report-assets && marge cypress/output/reports/finalreport/mochawesome-grouped.json --reportDir cypress/output/reports/finalreport --inline && npm run cleanup-report-assets
```

Steps executed:
1. Prepare/copy assets into `finalreport/resources`
2. Generate inline Mochawesome HTML report from merged JSON
3. Clean up split reports + raw screenshots/videos

## Recommended Workflow

Run scripts in this order after tests:

```bash
npm run cy:run
npm run merge-reports
npm run generate-report
```

Final report location:
- `cypress/output/reports/finalreport`
