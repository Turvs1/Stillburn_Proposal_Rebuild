# Stillburn Proposal Template

A print-ready, A4 solar estimate and proposal template.

## Files

- `proposal.html` — proposal structure
- `proposal.css` — visual and print styling
- `proposal.js` — example data binding and chart/panel rendering

## Dynamic data

Replace the `proposalData` object in `proposal.js` with values from the Stillburn estimator.

All simple values are bound using:

```html
<span data-bind="customerName"></span>
```

Width and height visualisations use:

```html
<div data-width-bind="usageCoverage"></div>
<div data-height-bind="overnightCoverage"></div>
```

## PDF generation

Recommended Playwright example:

```ts
await page.goto("file:///absolute/path/proposal.html", { waitUntil: "networkidle" });
await page.pdf({
  path: "stillburn-assessment.pdf",
  format: "A4",
  printBackground: true,
  margin: { top: "0", right: "0", bottom: "0", left: "0" }
});
```

## Production integration

For production, either:

1. Inject serialised data into `proposalData` before rendering, or
2. Convert the sections to React components and pass a typed `ProposalViewModel`.

Keep commercial calculations outside this template. The template should only present values returned by the estimator.