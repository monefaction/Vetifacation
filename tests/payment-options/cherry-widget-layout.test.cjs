const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '../..');
const read = (name) => fs.readFileSync(path.join(root, 'app/payment-options', name), 'utf8');
const css = read('cherry-calculator.module.css');
const component = read('CherryCalculator.tsx');

test('Cherry widget and mount have auto height, with no reserved minimum height', () => {
  assert.match(css, /\.widget\s*\{[^}]*width:\s*100%/s);
  assert.match(css, /\.mount\s*\{[^}]*width:\s*100%/s);
  assert.doesNotMatch(css, /min-height\s*:/, 'do not force blank space when Cherry does not render');
  assert.doesNotMatch(css, /height\s*:\s*\d+(?:px|vh|vw|rem)/);
});

test('Keeps the original Cherry widget, merchant configuration and calculator module', () => {
  assert.match(component, /https:\/\/files\.withcherry\.com\/widgets\/widget\.js/);
  assert.match(component, /slug:\s*"vetifaction-pllc"/);
  assert.match(component, /name:\s*"Vetifaction PLLC"/);
  assert.match(component, /defaultPurchaseAmount:\s*750/);
  assert.match(component, /\},\s*\["calculator"\]\)/);
});

test('Third-party analytics failure does not trigger a fake calculator or remove the mount', () => {
  assert.match(component, /const hasControls/);
  assert.match(component, /if \(hasControls\(\)\) setStatus\("ready"\)/);
  assert.match(component, /ref=\{host\}/);
  assert.match(css, /\.mountUnavailable\s*\{\s*display:\s*none/);
  assert.match(component, /MutationObserver\(checkReady\)/);
});
