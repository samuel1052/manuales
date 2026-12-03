const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const rows = JSON.parse(fs.readFileSync(path.join(root, 'manuales.json'), 'utf8'));
const ajax = rows.filter(row => row.marca === 'Ajax');
assert.equal(new Set(rows.map(row => row.id)).size, rows.length);
assert(ajax.length >= 270);
for (const row of ajax) {
  const links = Object.entries(row.documentos).filter(([key]) =>
    key.startsWith('manual_oficial_') || key.startsWith('guia_componente_'));
  assert(links.length, row.id);
  for (const [key, raw] of links) {
    const url = new URL(raw);
    assert.equal(url.origin, 'https://ajax.systems');
    assert.match(url.pathname, key.startsWith('manual_oficial_en')
      ? /^\/support\/manuals\/[a-z\d-]+\/$/
      : /^\/es\/support\/manuals\/[a-z\d-]+\/$/);
  }
  if (row.id.startsWith('ajax-ref-')) assert.equal(row.documentos.manual, null);
}
for (const id of ['ajax-doorprotect', 'ajax-hub-2', 'ajax-hub-hybrid']) {
  const row = ajax.find(x => x.id === id);
  assert(row.documentos.manual_oficial_es, id);
  const localPdf = path.resolve(root, row.documentos.manual);
  assert(fs.existsSync(localPdf), localPdf);
}
const link = (reference) => ajax.find(x => x.tags.includes(reference)).documentos.manual_oficial_es;
assert.match(link('FP.54HS.J'), /en54-fireprotect-heat-smoke-jeweller\/$/);
assert.match(link('NVR.AI2GAC32.Y'), /superior-nvr-h2dai2g\/$/);
assert.match(link('HB.BP.J-001'), /hub-bp-without-casing\/$/);
assert.match(link('HHG3.4G.F-001-EU'), /hub-hybrid-4g-without-casing\/$/);
console.log('PASS: referencias Ajax únicas, enlaces oficiales, variantes y PDF locales conservados');
