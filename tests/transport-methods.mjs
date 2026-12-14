// Every rpc('name') the page calls must be allowed by docs/transport.js, or the app shows 「未対応の操作です」.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const html = fs.readFileSync(new URL('../docs/index.html', import.meta.url), 'utf8');
const transport = fs.readFileSync(new URL('../docs/transport.js', import.meta.url), 'utf8');
const used = new Set([...html.matchAll(/rpc\('(\w+)'/g)].map(m => m[1]));
const allowed = new Set([...transport.split('const methods = new Set(')[1].split(')')[0].matchAll(/'(\w+)'/g)].map(m => m[1]));
assert.deepEqual([...used].filter(m => !allowed.has(m)), []);
console.log('PASS: every rpc call in the page is allowed by transport.js (' + used.size + ' methods)');
