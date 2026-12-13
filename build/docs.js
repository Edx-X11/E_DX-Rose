'use strict';
// Makes README.md and the website (site/index.html) from palette.json and catalog.js.
const L = require('./lib');
const { P, c } = L;
const CATALOG = require('./catalog');
const D = require('./dawn');

// What search engines and link previews read: the site's address, a picture, and a schema.org description
const SITE = 'https://rose.etworks.xyz/';
function seoHead() {
  const ld = { '@context': 'https://schema.org', '@type': 'CreativeWork', '@id': SITE + '#app', name: P.name, alternateName: ['EDX Rose', 'E_DX Rose theme', 'edx-rose'],
    description: P.description + ' Ports for terminals, editors, desktops, design tools, the web and apps including Discord and Firefox.',
    url: SITE, image: SITE + 'swatches.svg', genre: 'Colour theme', license: 'https://opensource.org/licenses/MIT', version: P.version,
    isAccessibleForFree: true, keywords: 'colour theme, color scheme, dark theme, rose, pink, terminal theme, VS Code theme, Discord theme, Firefox theme',
    // one stable id per project and one shared person across every etworks.xyz site, so search engines tie E_DX Rose to its maker
    author: { '@type': 'Person', '@id': 'https://maddie.etworks.xyz/#me', name: 'Maddie/Matta', alternateName: ['E_DX', 'Edx-X11', 'Maddie', 'Matta'],
      url: 'https://maddie.etworks.xyz/', sameAs: ['https://github.com/Edx-X11', 'https://etworks.xyz/'] },
    creator: { '@id': 'https://maddie.etworks.xyz/#me' }, publisher: { '@id': 'https://maddie.etworks.xyz/#me' },
    disambiguatingDescription: 'E_DX Rose is a rose colour theme and palette, dark or light, ported to terminals, editors, desktops and apps, made by Maddie/Matta (E_DX).',
    sameAs: ['https://github.com/Edx-X11/E_DX-Rose'] };
  return '<link rel="canonical" href="' + SITE + '">\n<meta property="og:type" content="website">\n<meta property="og:site_name" content="' + esc(P.name) + '">\n' +
    '<meta property="og:title" content="' + esc(P.name) + ': a dark rose colour theme for every app">\n<meta property="og:description" content="' + esc(P.description) + '">\n' +
    '<meta property="og:url" content="' + SITE + '">\n<meta property="og:image" content="' + SITE + 'swatches.svg">\n<meta name="author" content="Maddie/Matta (E_DX)">\n<meta name="twitter:card" content="summary">\n<meta name="robots" content="index, follow">\n<meta name="google-site-verification" content="t77h4sggH3XgYMzs8NRdiyl2HV5ctr5A-AEgLKgyeEc">\n' +
    '<script type="application/ld+json">' + JSON.stringify(ld).split('</').join('<\\/') + '</script>\n';
}

function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function md2html(s) { return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>'); }
const REPO = 'https://github.com/Edx-X11/E_DX-Rose';
const tree = function (p) { return REPO + '/tree/main/ports/' + p.split('/').map(encodeURIComponent).join('/'); };
const swatch = function (hex) { return '<img src="https://img.shields.io/badge/-' + hex.slice(1) + '-' + hex.slice(1) + '?style=flat-square" alt="' + hex + '" height="18">'; };

function readme() {
  let r = '<!-- Made by build/build.js from palette.json and build/catalog.js. Edit those, not this file. -->\n' +
    '<p align="center"><img src="ports/design/swatches.svg" alt="The E_DX Rose palette" width="900"></p>\n\n' +
    '<h1 align="center">' + P.name + '</h1>\n<p align="center">' + P.description + '<br><b><a href="https://rose.etworks.xyz/">See the palette and copy colours</a></b></p>\n\n' +
    P.name + ' started as the theme of the E_DX weather app and EDX Screen Terminal Plus. It is a dark rose palette: night backgrounds with a hint of plum, soft petal text, ' +
    'bloom pinks for anything you can click, and weather colours (storm, amber, green, sky…) for status and syntax. Like [Nord](https://www.nordtheme.com/), it is one palette with ' +
    'many ports, so your terminal, editor, desktop, browser and your own designs can all match.\n\n' +
    'It also comes in a light version, **' + D.DAWN.name + '**: soft blush backgrounds, deep plum text and rose accents, made for daytime. See [Rose Dawn (light)](#rose-dawn-light).\n\n';
  r += '## Contents\n\n- [The palette](#the-palette)\n- [Rose Dawn (light)](#rose-dawn-light)\n- [Roles: which colour to use for what](#roles-which-colour-to-use-for-what)\n- [Ports](#ports)\n' +
    CATALOG.map(function (g) { return '  - [' + g.group + '](#' + g.group.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/ /g, '-') + ')'; }).join('\n') +
    '\n- [Using it in your own UI](#using-it-in-your-own-ui)\n- [Making changes](#making-changes)\n- [Credits](#credits)\n- [Licence](#licence)\n\n';
  r += '## The palette\n\n';
  P.groups.forEach(function (g) {
    r += '### ' + g.name + '\n\n' + g.about + '\n\n| | Name | Hex | RGB | Use it for |\n|---|---|---|---|---|\n';
    g.colors.forEach(function (x) { r += '| ' + swatch(x.hex) + ' | **' + x.name + '** `' + x.id + '` | `' + x.hex + '` | `' + L.rgb(x.hex).join(', ') + '` | ' + x.use + ' |\n'; });
    r += '\n';
  });
  r += '### Terminal colours (ANSI 16)\n\n| | Normal | | Bright |\n|---|---|---|---|\n';
  ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'].forEach(function (k) {
    const b = 'bright' + k[0].toUpperCase() + k.slice(1);
    r += '| ' + k + ' | ' + swatch(P.ansi[k]) + ' `' + P.ansi[k] + '` | ' + b + ' | ' + swatch(P.ansi[b]) + ' `' + P.ansi[b] + '` |\n';
  });
  r += '\n## Rose Dawn (light)\n\n<p align="center"><img src="ports/design/swatches-dawn.svg" alt="The E_DX Rose Dawn palette" width="900"></p>\n\n' + D.DAWN.description + ' Every colour keeps its id and its job; only the shade changes, so a design made with the roles works in both.\n\n' +
    '| Id | Name | Dark | Dawn |\n|---|---|---|---|\n' + L.allColors().map(function (x) { const d = D.DAWN.colors[x.id]; return '| `' + x.id + '` | ' + x.name + ' | ' + swatch(x.hex) + ' `' + x.hex + '` | ' + swatch(d) + ' `' + d + '` |'; }).join('\n') + '\n\n' +
    '**Getting it:** ' + D.RULE + ' Where that differs:\n\n| Port | Rose Dawn |\n|---|---|\n' + D.WHERE.map(function (w) { return '| ' + w[0] + ' | ' + w[1] + ' |'; }).join('\n') + '\n';
  r += '\n## Roles: which colour to use for what\n\nPorts use these roles, so the palette reads the same way everywhere. Use them in your own designs too.\n\n| Role | Colour | Hex |\n|---|---|---|\n';
  Object.keys(P.roles).forEach(function (k) { r += '| `' + k + '` | `' + P.roles[k] + '` | ' + swatch(c[k]) + ' `' + c[k] + '` |\n'; });
  r += '\nEvery text role passes WCAG AA (4.5:1) on `background` and `surface`; `tests/validate.py` checks this on every change.\n\n## Ports\n\n' +
    'Every file is in [`ports/`](ports). Download the repo as a [zip](' + REPO + '/archive/refs/heads/main.zip) or grab the single file you need.\n\n';
  CATALOG.forEach(function (g) {
    r += '### ' + g.group + '\n\n| Port | Install |\n|---|---|\n';
    g.items.forEach(function (i) { r += '| [' + i[0] + '](ports/' + i[1].split('/').map(encodeURIComponent).join('/') + ') | ' + i[2].replace(/\|/g, '\\|') + ' |\n'; });
    r += '\n';
  });
  r += '## Using it in your own UI\n\n**Downloads:** every port, a zip per group, the VS Code `.vsix` and the swatch files are on the [Releases page](' + REPO + '/releases/latest). ' +
    '**npm:** `npm install @edx-x11/edx-rose --registry=https://npm.pkg.github.com` gives you the CSS, SCSS, Less, Tailwind, JSON and design tokens (`@edx-x11/edx-rose/css`, `/scss`, `/tailwind`...).\n\nThe quickest way is the CSS file:\n\n```css\n@import url("https://rose.etworks.xyz/edx-rose.css");\n\nbody   { background: var(--edx-background); color: var(--edx-text); }\n.card  { background: var(--edx-surface); border: 1px solid var(--edx-border); }\n.muted { color: var(--edx-text-muted); }\na, .accent { color: var(--edx-accent); }\nbutton { background: var(--edx-accent-strong); color: var(--edx-text-bright); }\n```\n\n' +
    'A few rules keep things looking like ' + P.name + ':\n\n' +
    '- Backgrounds step up from `night0` (frame) to `night1` (page) to `night2` (cards) to `night3` (hover, selection). Use `night4` only for borders.\n' +
    '- Body text is `petal2`; secondary text `petal1`; hints `petal0`. Keep `petal3` for headings and text on pink buttons.\n' +
    '- `bloom1` is the accent: links, focus rings, the active tab. `bloom0` fills buttons. `bloom2` is for hover and highlights.\n' +
    '- Use the weather colours only for meaning: `red` errors, `amber` warnings, `green` success, `blue`/`sky` information, `cyan` and `lilac` for code and charts.\n\n' +
    'For anything else, `ports/web/json/edx-rose.json` has every colour with its RGB value, and `palette.json` is the source of truth.\n\n' +
    '## Making changes\n\nAll ports are generated. Change `palette.json` (or a generator in `build/ports/`), then:\n\n```sh\nnode build/build.js        # remake ports/, README.md and site/\npython3 tests/validate.py  # parse every port, check contrast, load the Vim scheme in Vim\n```\n\n' +
    'CI runs both and fails if `ports/` is out of date. Ideas for new ports are welcome: add a generator in `build/ports/`, a line in `build/catalog.js`, and open a pull request.\n\n' +
    '## Credits\n\n- **[E_DX](https://github.com/Edx-X11)** (Edx-X11): creator of E_DX Rose, its colours and the apps it came from.\n- Built with [Claude](https://claude.ai) (Anthropic).\n\n' +
    '## Licence\n\n[MIT](LICENSE) © ' + P.author + '. Inspired by [Nord](https://www.nordtheme.com/) and [Nordic](https://github.com/EliverLara/Nordic); no files from either are used.\n';
  return r;
}

function site() {
  const css = ':root{' + L.allColors().map(function (x) { return '--' + x.id + ':' + x.hex; }).join(';') + '}' +
    '*{box-sizing:border-box}body{margin:0;background:var(--night1);color:var(--petal2);font:16px/1.55 "Segoe UI",Ubuntu,system-ui,sans-serif}' +
    'a{color:var(--bloom1)}a:hover{color:var(--bloom2)}code{font-family:Consolas,"JetBrains Mono",monospace;background:var(--night2);border:1px solid var(--night4);border-radius:5px;padding:0 4px;font-size:.88em}' +
    'header{background:var(--night0);border-top:5px solid var(--bloom1);padding:48px 24px 36px;text-align:center}header h1{margin:0;font-size:44px;color:var(--petal3)}header p{color:var(--petal1);max-width:720px;margin:10px auto 0}' +
    '.links{margin-top:20px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.btn{display:inline-block;padding:9px 18px;border-radius:8px;background:var(--bloom0);color:var(--petal3);text-decoration:none;font-weight:600}.btn.alt{background:var(--night3);color:var(--petal2)}.btn:hover{background:var(--bloom1);color:var(--night1)}' +
    'main{max-width:1120px;margin:0 auto;padding:12px 24px 60px}h2{color:var(--petal3);margin:44px 0 6px;font-size:26px}h2+p,.about{color:var(--petal1);margin-top:0}' +
    '.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px;margin-top:14px}' +
    '.sw{display:flex;flex-direction:column;justify-content:flex-start;align-items:stretch;background:var(--night2);border:1px solid var(--night4);border-radius:12px;overflow:hidden;cursor:pointer;text-align:left;color:inherit;font:inherit;padding:0}.sw:hover,.sw:focus-visible{border-color:var(--bloom1);outline:none}' +
    '.sw .chip{height:84px;border-bottom:1px solid var(--night4)}.sw .t{padding:8px 10px 10px}.sw b{display:block;color:var(--petal3);font-size:14px}.sw span{display:block;font:13px Consolas,monospace;color:var(--petal1)}.sw small{display:block;color:var(--petal0);font-size:12px;margin-top:3px;line-height:1.35}' +
    '.ansi{display:grid;grid-template-columns:repeat(8,1fr);gap:8px;margin-top:14px}.ansi .sw .chip{height:44px}' +
    'table{border-collapse:collapse;width:100%;margin-top:12px;font-size:15px}th,td{text-align:left;padding:8px 10px;border-bottom:1px solid var(--night3);vertical-align:top}th{color:var(--petal1);font-weight:600}@media(min-width:600px){td:first-child{white-space:nowrap}}td{overflow-wrap:anywhere}' +
    '.dot{display:inline-block;width:14px;height:14px;border-radius:4px;vertical-align:-2px;margin-right:6px;border:1px solid var(--night4)}' +
    '.preview{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:14px}@media(max-width:800px){.preview{grid-template-columns:1fr}.ansi{grid-template-columns:repeat(4,1fr)}}' +
    '.win{display:flex;flex-direction:column;min-width:0;background:var(--night0);border:1px solid var(--night4);border-radius:12px;overflow:hidden}.bar{background:var(--night0);padding:8px 12px;color:var(--petal0);font-size:13px;border-bottom:1px solid var(--night3)}' +
    'pre{flex:1;margin:0;padding:14px 16px;background:var(--night1);font:14px/1.6 Consolas,"JetBrains Mono",monospace;overflow:auto;color:var(--petal2)}' +
    '.ui{padding:16px;background:var(--night1)}.card{background:var(--night2);border:1px solid var(--night4);border-top:3px solid var(--bloom1);border-radius:10px;padding:14px;margin-bottom:12px}' +
    '.card h4{margin:0 0 4px;color:var(--petal3)}.pill{display:inline-block;padding:2px 9px;border-radius:99px;font-size:12px;margin-right:6px}' +
    '.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:var(--bloom0);color:var(--petal3);padding:9px 18px;border-radius:8px;opacity:0;transition:opacity .2s;pointer-events:none}.toast.on{opacity:1}' +
    'details{background:var(--night2);border:1px solid var(--night4);border-radius:10px;margin-top:10px}summary{cursor:pointer;padding:12px 14px;color:var(--petal3);font-weight:600}details table{margin:0}details td{border-color:var(--night3)}' +
    'footer{text-align:center;color:var(--petal0);padding:28px;border-top:1px solid var(--night3)}';
  const card = function (x, small) {
    return '<button class="sw" data-hex="' + x.hex + '" title="Copy ' + x.hex + '"><div class="chip" style="background:' + x.hex + '"></div><div class="t"><b>' + esc(x.name) + '</b><span>' + x.hex + ' · ' + x.id + '</span>' + (small === false ? '' : '<small>' + esc(x.use) + '</small>') + '</div></button>';
  };
  const S = require('./ports/editors').SYNTAX;
  const sp = function (col, t) { return '<span style="color:' + col + '">' + esc(t) + '</span>'; };
  const code = sp(S.comment, '// Fetches the forecast and paints the board') + '\n' + sp(S.keyword, 'export async ') + sp(S.storage, 'function ') + sp(S.func, 'loadWeather') + sp(S.punctuation, '(') + sp(S.parameter, 'city') + sp(S.punctuation, ', ') + sp(S.parameter, 'units') + sp(S.operator, ' = ') + sp(S.string, "'metric'") + sp(S.punctuation, ') {') + '\n  ' +
    sp(S.storage, 'const ') + sp(S.variable, 'url') + sp(S.operator, ' = ') + sp(S.string, '`/api/forecast?q=') + sp(S.escape, '${') + sp(S.variable, 'city') + sp(S.escape, '}') + sp(S.string, '`') + sp(S.punctuation, ';') + '\n  ' +
    sp(S.storage, 'const ') + sp(S.variable, 'data') + sp(S.operator, ' = ') + sp(S.keyword, 'await ') + sp(S.func, 'fetch') + sp(S.punctuation, '(') + sp(S.variable, 'url') + sp(S.punctuation, ').') + sp(S.func, 'then') + sp(S.punctuation, '(') + sp(S.parameter, 'r') + sp(S.operator, ' => ') + sp(S.variable, 'r') + sp(S.punctuation, '.') + sp(S.func, 'json') + sp(S.punctuation, '());') + '\n  ' +
    sp(S.keyword, 'if ') + sp(S.punctuation, '(') + sp(S.variable, 'data') + sp(S.punctuation, '.') + sp(S.property, 'temp') + sp(S.operator, ' < ') + sp(S.number, '4') + sp(S.punctuation, ') ') + sp(S.variable, 'board') + sp(S.punctuation, '.') + sp(S.func, 'warn') + sp(S.punctuation, '(') + sp(S.string, "'Frost tonight'") + sp(S.punctuation, ');') + '\n  ' +
    sp(S.keyword, 'return ') + sp(S.punctuation, '{ ') + sp(S.property, 'city') + sp(S.punctuation, ', ') + sp(S.property, 'rain') + sp(S.punctuation, ': ') + sp(S.variable, 'data') + sp(S.punctuation, '.') + sp(S.property, 'rain') + sp(S.operator, ' ?? ') + sp(S.constant, 'null') + sp(S.punctuation, ' };') + '\n' + sp(S.punctuation, '}');
  const A = P.ansi;
  const term = sp(A.green, 'edx@arch') + sp(c.textFaint, ':') + sp(A.blue, '~/Projects') + sp(c.textFaint, ' $ ') + 'git status\nOn branch ' + sp(A.magenta, 'main') + '\nChanges to be committed:\n  ' + sp(A.green, 'modified:   palette.json') + '\n  ' + sp(A.green, 'new file:   ports/apps/obsidian/theme.css') + '\nChanges not staged:\n  ' + sp(A.red, 'deleted:    old-theme.css') + '\n' +
    sp(A.green, 'edx@arch') + sp(c.textFaint, ':') + sp(A.blue, '~/Projects') + sp(c.textFaint, ' $ ') + 'npm test\n' + sp(A.yellow, '⚠ 1 warning') + '  ' + sp(A.cyan, '59 files') + '  ' + sp(A.brightGreen, '✓ all passed') + sp(c.cursor, ' █');
  const ui = '<div class="ui"><div class="card"><h4>Glasgow</h4><div style="color:var(--petal1)">Light rain, 7°C</div><div style="margin-top:8px"><span class="pill" style="background:var(--night3);color:var(--sky)">Rain 80%</span><span class="pill" style="background:var(--night3);color:var(--amber)">Wind 24 mph</span></div></div>' +
    '<div class="card" style="border-top-color:var(--green)"><h4>Server running</h4><div style="color:var(--petal1)">2 players online · 20 TPS</div></div><a class="btn" href="#ports">Primary button</a> <a class="btn alt" href="#ports">Secondary</a></div>';
  let h = '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>' + P.name + ': dark rose colour theme for terminals, editors and Discord</title>\n<meta name="description" content="' + esc(P.description) + '">\n<meta name="theme-color" content="' + c.background + '">\n' + seoHead() + '<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 10 10%22%3E%3Ccircle cx=%225%22 cy=%225%22 r=%225%22 fill=%22%23e7a3ad%22/%3E%3C/svg%3E">\n<style>' + css + '</style>\n<link rel="stylesheet" href="edx-load.css">\n<script src="edx-load.js"></script>\n</head>\n<body>\n<div class="edx-load follow-scheme" aria-hidden="true"><img src="edx-logo.png" width="112" height="112" alt=""><p>E_DX Rose<span>rose.etworks.xyz</span></p><b><i></i></b></div>\n' +
    '<header><h1>' + P.name + '</h1><p>' + esc(P.description) + ' Click any colour to copy it.</p><div class="links"><a class="btn" href="#ports">Get a port</a><a class="btn alt" href="' + REPO + '">GitHub</a><a class="btn alt" href="' + REPO + '/archive/refs/heads/main.zip">Download everything</a><a class="btn alt" href="#dawn">Light version</a><a class="btn alt" href="edx-rose.css">edx-rose.css</a></div></header>\n<main>\n';
  P.groups.forEach(function (g) { h += '<h2>' + esc(g.name) + '</h2><p>' + esc(g.about) + '</p><div class="grid">' + g.colors.map(function (x) { return card(x); }).join('') + '</div>\n'; });
  h += '<h2 id="dawn">' + esc(D.DAWN.name) + '</h2><p>' + esc(D.DAWN.description) + ' Same ids and jobs, lighter shades. Every port comes in it too: the same file with <code>-dawn</code> in its name.</p><div class="grid">' +
    L.allColors().map(function (x) { return card({ name: x.name, id: x.id, hex: D.DAWN.colors[x.id], use: x.use }); }).join('') + '</div>\n';
  h += '<h2>Terminal colours</h2><p>The ANSI 16 that every terminal port uses. Top row normal, bottom row bright.</p><div class="ansi">' +
    L.ANSI_ORDER.map(function (k) { return card({ name: k, id: '', hex: A[k], use: '' }, false); }).join('') + '</div>\n';
  h += '<h2>Preview</h2><p>How the palette looks in code, a terminal and an app.</p><div class="preview"><div class="win"><div class="bar">weather.js</div><pre>' + code + '</pre></div><div class="win"><div class="bar">Terminal</div><pre>' + term + '</pre></div><div class="win" style="grid-column:1/-1"><div class="bar">App UI</div>' + ui + '</div></div>\n';
  h += '<h2>Roles</h2><p>Which colour to use for what. Ports follow these, and so can your designs.</p><table><tr><th>Role</th><th>Colour</th><th>CSS variable</th></tr>' +
    Object.keys(P.roles).map(function (k) { return '<tr><td><code>' + k + '</code></td><td><span class="dot" style="background:' + c[k] + '"></span>' + P.roles[k] + ' <code>' + c[k] + '</code></td><td><code>var(--edx-' + k.replace(/[A-Z]/g, function (m) { return '-' + m.toLowerCase(); }) + ')</code></td></tr>'; }).join('') + '</table>\n';
  h += '<h2 id="ports">Ports</h2><p>' + CATALOG.reduce(function (n, g) { return n + g.items.length; }, 0) + ' ports. Each link opens its folder on GitHub.</p>' +
    CATALOG.map(function (g, i) { return '<details' + (i === 0 ? ' open' : '') + '><summary>' + esc(g.group) + ' (' + g.items.length + ')</summary><table>' + g.items.map(function (it) { return '<tr><td><a href="' + tree(it[1]) + '">' + esc(it[0]) + '</a></td><td>' + md2html(it[2]) + '</td></tr>'; }).join('') + '</table></details>'; }).join('\n') + '\n';
  h += '</main>\n<footer>' + P.name + ' ' + P.version + ' · MIT · made by <a href="https://maddie.etworks.xyz/">Maddie/Matta (E_DX)</a>' +
    '<nav aria-label="More by E_DX" style="margin-top:8px">More by E_DX: <a href="https://quill.etworks.xyz/">EDX Quill</a>, ' +
    '<a href="https://edx-x11.github.io/rbi/">RBI Archive</a>, <a href="https://edx-x11.github.io/E_DX-s-weather-script/">EDX Live Weather</a> and ' +
    '<a href="https://edx-x11.github.io/EDX-Screen-Terminal-Plus/">EDX Screen Terminal Plus</a>.</nav></footer>\n<div class="toast" id="toast" role="status"></div>\n' +
    '<script>\n(function () {\n  var toast = document.getElementById("toast"), timer;\n  function show(t) { toast.textContent = t; toast.classList.add("on"); clearTimeout(timer); timer = setTimeout(function () { toast.classList.remove("on"); }, 1400); }\n' +
    '  function copy(text) {\n    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);\n    var a = document.createElement("textarea"); a.value = text; a.style.position = "fixed"; a.style.opacity = "0"; document.body.appendChild(a); a.select();\n    try { document.execCommand("copy"); } finally { document.body.removeChild(a); }\n    return Promise.resolve();\n  }\n' +
    '  document.addEventListener("click", function (e) {\n    var b = e.target.closest(".sw"); if (!b) return;\n    var hex = b.getAttribute("data-hex");\n    copy(hex).then(function () { show("Copied " + hex); }, function () { show(hex); });\n  });\n})();\n</script>\n</body>\n</html>\n';
  return h;
}

module.exports = function () {
  return { readme: readme(), site: site() };
};
