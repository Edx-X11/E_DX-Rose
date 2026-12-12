#!/usr/bin/env node
'use strict';
// Makes the release files in dist/:
//   dist/npm/                      the @edx-x11/edx-rose package (CSS, SCSS, Less, Tailwind, JSON, tokens, JS)
//   dist/files/                    the release downloads: everything, one zip per group, and the most-used single files
// Usage: node build/package.js [version]   (default: the version in palette.json)
const fs = require('fs');
const path = require('path');
const cp = require('child_process');
const L = require('./lib');
const { P } = L;

const version = process.argv[2] || P.version;
if (!/^\d+\.\d+\.\d+$/.test(version)) { console.error('Version must look like 1.2.3'); process.exit(2); }
const ROOT = L.ROOT, PORTS = path.join(ROOT, 'ports'), DIST = path.join(ROOT, 'dist');
fs.rmSync(DIST, { recursive: true, force: true });
const NPM = path.join(DIST, 'npm'), FILES = path.join(DIST, 'files');
fs.mkdirSync(NPM, { recursive: true });
fs.mkdirSync(FILES, { recursive: true });
const copy = function (from, to) { fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(from, to); };

// ---- npm package
[['web/css/edx-rose.css', 'edx-rose.css'], ['web/scss/_edx-rose.scss', 'scss/_edx-rose.scss'], ['web/less/edx-rose.less', 'less/edx-rose.less'],
  ['web/tailwind/edx-rose.preset.js', 'tailwind/preset.js'], ['web/tailwind/edx-rose.theme.css', 'tailwind/theme.css'],
  ['web/json/edx-rose.json', 'edx-rose.json'], ['design/tokens/edx-rose.tokens.json', 'tokens/edx-rose.tokens.json'],
  ['design/swatches.svg', 'swatches.svg'],
  // Rose Dawn, the light version: the same files with -dawn
  ['web/css/edx-rose-dawn.css', 'edx-rose-dawn.css'], ['web/scss/_edx-rose-dawn.scss', 'scss/_edx-rose-dawn.scss'], ['web/less/edx-rose-dawn.less', 'less/edx-rose-dawn.less'],
  ['web/tailwind/edx-rose-dawn.preset.js', 'tailwind/preset-dawn.js'], ['web/tailwind/edx-rose-dawn.theme.css', 'tailwind/theme-dawn.css'],
  ['web/json/edx-rose-dawn.json', 'edx-rose-dawn.json'], ['design/tokens/edx-rose-dawn.tokens.json', 'tokens/edx-rose-dawn.tokens.json'],
  ['design/swatches-dawn.svg', 'swatches-dawn.svg']].forEach(function (f) { copy(path.join(PORTS, f[0]), path.join(NPM, f[1])); });
const roles = {};
Object.keys(P.roles).forEach(function (k) { roles[k] = L.c[k]; });
const colors = {};
L.allColors().forEach(function (x) { colors[x.id] = x.hex; });
// Rose Dawn, the light version: the same ids with lighter shades
const D = L.VARIANTS.find(function (v) { return v.id === 'dawn'; });
const dawn = { name: D.name, colors: D.colors, roles: {}, ansi: D.ansi };
Object.keys(P.roles).forEach(function (k) { dawn.roles[k] = D.colors[P.roles[k]]; });
fs.writeFileSync(path.join(NPM, 'index.js'), "'use strict';\n// " + P.name + ' ' + version + ' (' + P.homepage + ', MIT)\nmodule.exports = ' +
  JSON.stringify({ name: P.name, version: version, colors: colors, roles: roles, ansi: P.ansi, dawn: dawn }, null, 2) + ';\n');
fs.writeFileSync(path.join(NPM, 'index.d.ts'), '// ' + P.name + ' ' + version + '\ndeclare const edxRose: {\n  name: string;\n  version: string;\n  colors: Record<' +
  Object.keys(colors).map(function (k) { return JSON.stringify(k); }).join(' | ') + ', string>;\n  roles: Record<' + Object.keys(roles).map(function (k) { return JSON.stringify(k); }).join(' | ') +
  ', string>;\n  ansi: Record<string, string>;\n  /** Rose Dawn, the light version */\n  dawn: { name: string; colors: Record<string, string>; roles: Record<string, string>; ansi: Record<string, string> };\n};\nexport = edxRose;\n');
fs.writeFileSync(path.join(NPM, 'package.json'), JSON.stringify({
  name: '@edx-x11/edx-rose', version: version, description: P.description, license: 'MIT', author: P.author,
  homepage: P.homepage, repository: { type: 'git', url: 'git+' + P.homepage + '.git' },
  keywords: ['theme', 'palette', 'colors', 'dark', 'light', 'rose', 'css', 'tailwind', 'design-tokens'],
  main: 'index.js', types: 'index.d.ts', style: 'edx-rose.css',
  exports: { '.': { types: './index.d.ts', default: './index.js' }, './css': './edx-rose.css', './edx-rose.css': './edx-rose.css', './scss': './scss/_edx-rose.scss',
    './less': './less/edx-rose.less', './tailwind': './tailwind/preset.js', './tailwind/theme.css': './tailwind/theme.css', './json': './edx-rose.json',
    './tokens': './tokens/edx-rose.tokens.json',
    './dawn/css': './edx-rose-dawn.css', './edx-rose-dawn.css': './edx-rose-dawn.css', './dawn/scss': './scss/_edx-rose-dawn.scss', './dawn/less': './less/edx-rose-dawn.less',
    './dawn/tailwind': './tailwind/preset-dawn.js', './dawn/tailwind/theme.css': './tailwind/theme-dawn.css', './dawn/json': './edx-rose-dawn.json', './dawn/tokens': './tokens/edx-rose-dawn.tokens.json',
    './package.json': './package.json' },
  files: ['*.js', '*.d.ts', '*.css', '*.json', '*.svg', 'scss', 'less', 'tailwind', 'tokens', 'README.md', 'LICENSE'],
  publishConfig: { registry: 'https://npm.pkg.github.com' }
}, null, 2) + '\n');
fs.writeFileSync(path.join(NPM, 'README.md'), '# ' + P.name + '\n\n' + P.description + '\n\n```sh\nnpm install @edx-x11/edx-rose --registry=https://npm.pkg.github.com\n```\n\n' +
  '```css\n@import "@edx-x11/edx-rose/css";\nbody { background: var(--edx-background); color: var(--edx-text); }\n```\n\n' +
  '```js\nconst rose = require("@edx-x11/edx-rose");\nrose.roles.accent; // "' + L.c.accent + '"\n```\n\n' +
  'Also: `@edx-x11/edx-rose/scss`, `/less`, `/tailwind` (v3 preset), `/tailwind/theme.css` (v4), `/json`, `/tokens`.\n\n' +
  '**Rose Dawn**, the light version, uses the same variable names: `@import "@edx-x11/edx-rose/dawn/css"`, and `/dawn/scss`, `/dawn/less`, `/dawn/tailwind`, `/dawn/json`, `/dawn/tokens`; `rose.dawn.roles.accent` in JS. Every other port is in the [repository](' + P.homepage + ').\n');
copy(path.join(ROOT, 'LICENSE'), path.join(NPM, 'LICENSE'));

// ---- release files
const zip = function (name, dir) { cp.execFileSync('zip', ['-qr', path.join(FILES, name), '.'], { cwd: dir }); };
const tag = 'EDX-Rose-' + version;
zip(tag + '-all-ports.zip', PORTS);
fs.readdirSync(PORTS).filter(function (d) { return fs.statSync(path.join(PORTS, d)).isDirectory(); }).forEach(function (d) {
  zip(tag + '-' + d + '.zip', path.join(PORTS, d));
});
[['design/adobe/EDX-Rose.ase', 'EDX-Rose.ase'], ['design/gimp/EDX-Rose.gpl', 'EDX-Rose.gpl'], ['web/css/edx-rose.css', 'edx-rose.css'],
  ['web/json/edx-rose.json', 'edx-rose.json'], ['design/tokens/edx-rose.tokens.json', 'edx-rose.tokens.json'], ['design/swatches.svg', 'EDX-Rose-swatches.svg'],
  ['terminals/windows-terminal/edx-rose.json', 'edx-rose-windows-terminal.json'], ['desktop/kde-plasma/EDXRose.colors', 'EDXRose.colors'],
  ['editors/jetbrains/EDX_Rose.icls', 'EDX_Rose.icls'], ['terminals/iterm2/EDX-Rose.itermcolors', 'EDX-Rose.itermcolors'],
  ['design/adobe/EDX-Rose-Dawn.ase', 'EDX-Rose-Dawn.ase'], ['design/gimp/EDX-Rose-Dawn.gpl', 'EDX-Rose-Dawn.gpl'], ['web/css/edx-rose-dawn.css', 'edx-rose-dawn.css'],
  ['design/swatches-dawn.svg', 'EDX-Rose-Dawn-swatches.svg'], ['terminals/windows-terminal/edx-rose-dawn.json', 'edx-rose-dawn-windows-terminal.json'],
  ['desktop/kde-plasma/EDXRoseDawn.colors', 'EDXRoseDawn.colors'], ['editors/jetbrains/EDX_Rose_Dawn.icls', 'EDX_Rose_Dawn.icls'], ['terminals/iterm2/EDX-Rose-Dawn.itermcolors', 'EDX-Rose-Dawn.itermcolors']].forEach(function (f) {
  copy(path.join(PORTS, f[0]), path.join(FILES, f[1]));
});
console.log('dist/npm: @edx-x11/edx-rose ' + version + '\ndist/files:\n  ' + fs.readdirSync(FILES).sort().join('\n  '));
