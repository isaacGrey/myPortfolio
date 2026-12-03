// Vite includes the local image assets at build time. A missing asset is
// omitted rather than rendering a broken screenshot or cover.
const files = import.meta.glob('../assets/embm-efiscal/*.webp', {
  eager: true, query: '?url', import: 'default',
});
const asset = (name) => files[`../assets/embm-efiscal/${name}.webp`];

export const efiscalCover = asset('01-homepage') ?? null;
export const efiscalScreenshots = [
  ['02-invoice-workstation', 'Sales invoice workstation', 'Sales invoice creation and calculation'],
  ['03-issued-invoice', 'Issued invoice document viewer', 'Committed development invoice record'],
  ['04-accounting-reconciliation', 'Accounting reconciliation workspace', 'Accounting reconciliation'],
  ['05-integration-marketplace', 'Integration marketplace', 'Planned connectors and development integration workflows'],
  ['06-field-mapping', 'Field mapping workspace', 'Accounting field mapping'],
  ['07-reporting-preparation', 'BIR reporting preparation', 'Internal reporting evidence preparation'],
  ['08-production-readiness', 'Production readiness controls', 'Production readiness and regulatory safeguards'],
  ['09-mobile-invoice-workstation', 'Mobile invoice workstation', 'Responsive mobile invoice workflow'],
].map(([name, alt, caption]) => ({ src: asset(name), alt, caption }))
  .filter(({ src }) => Boolean(src));
