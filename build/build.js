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

function pass() {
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

// Names inside a port and in its file name get the variant on the end, so both can be installed
// side by side: edx-rose.toml -> edx-rose-dawn.toml, EDXRose -> EDXRoseDawn, "EDX Rose" -> "EDX Rose Dawn".
const NAME = /(EDXRose|EdxRose|EDX-Rose|EDX_Rose|EDX Rose|edx-rose|edx_rose)(?![-_ ]?[Dd]awn)/g;
function rename(s, v) {
  const t = v[0].toUpperCase() + v.slice(1);
  return s.replace(NAME, function (m) {
    if (m === 'EDXRose' || m === 'EdxRose') return m + t;
    if (m === 'EDX-Rose') return m + '-' + t;
    if (m === 'EDX_Rose') return m + '_' + t;
    if (m === 'EDX Rose') return m + ' ' + t;
    if (m === 'edx_rose') return m + '_' + v;
    return m + '-' + v;
  });
}
function variantPath(f, v) {
  let p = f.replace(/^apps\/(firefox|chromium)\//, 'apps/$1-' + v + '/');
  if (p !== f) return p;
  const i = p.lastIndexOf('/'), dir = p.slice(0, i + 1), base = p.slice(i + 1);
  let nb = rename(base, v);
  if (nb === base) nb = f.startsWith('mobile/android/') ? base.replace(/\.xml$/, '_' + v + '.xml') : base.replace(/(\.[^.]+)$/, '-' + v + '$1');
  return dir + nb;
}
// Ports that hold both variants in one place instead of a second copy
const MERGED = {
  'editors/vscode/package.json': function (dark, light) {
    const d = JSON.parse(dark), l = JSON.parse(light);
    d.contributes.themes = d.contributes.themes.concat(l.contributes.themes.map(function (t) { t.path = t.path.replace('edx-rose-color-theme', 'edx-rose-' + 'dawn-color-theme'); return t; }));
    return JSON.stringify(d, null, 2) + '\n';
  },
  'editors/zed/edx-rose.json': function (dark, light) {
    const d = JSON.parse(dark); d.themes = d.themes.concat(JSON.parse(light).themes); return JSON.stringify(d, null, 2) + '\n';
  },
  'apps/obsidian/EDX Rose/theme.css': function (dark, light) {
    return dark + '\n' + light.slice(light.indexOf('.theme-dark')).replace('.theme-dark', '.theme-light');
  },
  'apps/spicetify/EDXRose/color.ini': function (dark, light) { return dark + '\n' + light.slice(light.indexOf('[')); }
};
// Light copies that make no sense on their own: the merged files' extras and the Windows accent
const SKIP = ['apps/obsidian/EDX Rose/manifest.json', 'apps/spicetify/EDXRose/user.css', 'engines/unity/README.md', 'desktop/windows/EDX-Rose-accent.reg', 'editors/vscode/README.md'];

function all() {
  L.useVariant(null);
  const files = pass();
  L.VARIANTS.forEach(function (v) {
    L.useVariant(v.id);
    const made = pass();
    Object.keys(made).forEach(function (f) {
      if (SKIP.indexOf(f) >= 0) return;
      const body = Buffer.isBuffer(made[f]) ? made[f] : rename(made[f], v.id);
      if (MERGED[f]) { files[f] = MERGED[f](files[f], body); return; }
      const to = variantPath(f, v.id);
      if (files[to]) throw new Error('Two ports write ' + to);
      files[to] = f.startsWith('mobile/android/') ? body.replace(/(name="|@color\/)edx_/g, '$1edx_' + v.id + '_') : body;
    });
    L.useVariant(null);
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
module.exports = { all: all, GROUPS: GROUPS, variantPath: variantPath };
