#!/usr/bin/env node
'use strict';
// Makes every port in ports/ from palette.json.
//   node build/build.js          write ports/
//   node build/build.js --check  fail if ports/ is out of date (used by CI)
const fs = require('fs');
const path = require('path');
const L = require('./lib');

const GROUPS = ['terminals', 'desktop', 'editors', 'web', 'design', 'apps'];
const OUT = path.join(L.ROOT, 'ports');

function all() {
  const files = {};
  GROUPS.forEach(function (g) {
    const made = require('./ports/' + g)();
    Object.keys(made).forEach(function (f) {
      if (files[f]) throw new Error('Two ports write ' + f);
      files[f] = made[f];
    });
  });
  return files;
}

// README.md and the website, made from the same palette and port list
function extras() {
  const d = require('./docs')();
  return { 'README.md': d.readme, 'site/index.html': d.site };
}

function walk(dir, base, list) {
  if (!fs.existsSync(dir)) return list;
  fs.readdirSync(dir).forEach(function (n) {
    const p = path.join(dir, n), rel = base ? base + '/' + n : n;
    if (fs.statSync(p).isDirectory()) walk(p, rel, list); else list.push(rel);
  });
  return list;
}

function main() {
  const check = process.argv.indexOf('--check') >= 0;
  const files = all();
  const extra = extras();
  const names = Object.keys(files).sort();
  const have = walk(OUT, '', []).filter(function (f) { return f !== 'README.md'; });
  const problems = [];
  names.forEach(function (f) {
    const want = Buffer.isBuffer(files[f]) ? files[f] : Buffer.from(files[f], 'utf8');
    const p = path.join(OUT, f);
    const now = fs.existsSync(p) ? fs.readFileSync(p) : null;
    if (now && now.equals(want)) return;
    if (check) { problems.push((now ? 'changed: ' : 'missing: ') + f); return; }
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, want);
  });
  have.forEach(function (f) {
    if (files[f]) return;
    if (check) problems.push('not made by the build: ' + f);
    else fs.unlinkSync(path.join(OUT, f));
  });
  Object.keys(extra).forEach(function (f) {
    const p = path.join(L.ROOT, f), want = Buffer.from(extra[f], 'utf8');
    const now = fs.existsSync(p) ? fs.readFileSync(p) : null;
    if (now && now.equals(want)) return;
    if (check) problems.push((now ? 'changed: ' : 'missing: ') + f);
    else { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, want); }
  });
  if (check) {
    if (problems.length) { console.error('Generated files are out of date. Run: node build/build.js\n  ' + problems.join('\n  ')); process.exit(1); }
    console.log('ports/ is up to date (' + names.length + ' files).');
  } else console.log('Wrote ' + names.length + ' files to ports/.');
}

if (require.main === module) main();
module.exports = { all: all, GROUPS: GROUPS };
