// 「引いた番号をコピー」: every drawn number, grouped by 出演グループ (one-group event: all; 対バン: by 推しグループ).
import fs from 'node:fs';
import assert from 'node:assert/strict';
const html = fs.readFileSync(new URL('../docs/index.html', import.meta.url), 'utf8');
const src = html.slice(html.indexOf('function drawnNumbersText(l){'), html.indexOf('async function copyDrawnNumbers(l){'));
const make = data => new Function('data', src + '\nreturn drawnNumbersText;')(data);
const members = [
  { id: 'a', name: 'A', groups: ['CODE:XIII'] },
  { id: 'b', name: 'B', groups: ['PSYCHOデリック'] },
  { id: 'c', name: 'C', groups: ['CODE:XIII', 'PSYCHOデリック'] },
  { id: 'd', name: 'D', groups: [] },
];
const t = (liveId, memberId, number, status = '余り') => ({ liveId, memberId, number, status });
const tickets = [
  t('one', 'a', '18', '捌けた'), t('one', 'b', '2', '自分用'), t('one', 'a', '1'), t('one', 'c', '9', '未発券'), t('one', 'd', '7', '取引中'), t('one', 'x', '5'), t('one', 'a', ''),
  t('two', 'a', '10'), t('two', 'b', '3'), t('two', 'b', '12', '捌けた'), t('two', 'c', '4'), t('two', 'd', '6'), t('two', 'a', 'A2'),
  t('none', 'a', '8'), t('none', 'd', '11'),
];
const text = make({ members, tickets });
assert.equal(text({ id: 'one', groups: ['CODE:XIII'] }), 'CODE:XIII\n1,2,5,7,9,18', 'one group: every number of every status, numeric order');
assert.equal(text({ id: 'two', groups: ['PSYCHOデリック', 'CODE:XIII'] }), 'PSYCHOデリック\n3,12\n\nCODE:XIII\n10,A2\n\n推しグループ未設定\n4,6');
assert.equal(text({ id: 'none', groups: [] }), 'CODE:XIII\n8\n\n推しグループ未設定\n11');
assert.equal(text({ id: 'empty', groups: ['CODE:XIII'] }), '');
assert.equal(make({ members: [{ id: 'a', name: 'A' }], tickets: [t('two', 'a', '1')] })({ id: 'two', groups: ['X', 'Y'] }), '推しグループ未設定\n1', 'old cached data without groups');
console.log('PASS: drawn numbers copy (one group, 対バン by 推しグループ, unregistered event, empty, old data)');
