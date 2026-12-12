#!/usr/bin/env node
'use strict';
// Writes the GitHub wiki pages from palette.json and catalog.js.
//   git clone https://github.com/Edx-X11/E_DX-Rose.wiki.git ../E_DX-Rose.wiki
//   node build/wiki.js ../E_DX-Rose.wiki
const fs = require('fs');
const path = require('path');
const L = require('./lib');
const { P, c } = L;
const CATALOG = require('./catalog');
const D = require('./dawn');

const out = process.argv[2];
if (!out) { console.error('Usage: node build/wiki.js <wiki folder>'); process.exit(2); }
const REPO = 'https://github.com/Edx-X11/E_DX-Rose';
const SITE = 'https://edx-x11.github.io/E_DX-Rose/';
const sw = function (hex) { return '<img src="https://img.shields.io/badge/-' + hex.slice(1) + '-' + hex.slice(1) + '?style=flat-square" alt="' + hex + '" height="16">'; };
const slug = function (g) { return g.replace(/ and /g, '-and-').replace(/[^A-Za-z0-9-]+/g, '-').replace(/-+/g, '-').replace(/-$/, ''); };
const pages = {};

pages.Home = '# ' + P.name + '\n\n' + P.description + '\n\n' +
  '![The palette](' + REPO + '/raw/main/ports/design/swatches.svg)\n\n' +
  P.name + ' is one dark rose palette, with a light version called Rose Dawn, and ports for terminals, desktops, editors, design tools, game engines, phones and apps, so everything you use can match. ' +
  'It started as the theme of the EDX Live Weather apps and E_DX SCREEN TERMINAL PLUS.\n\n' +
  '**Quick links:** [the palette page](' + SITE + ') (click a colour to copy it) · [download everything](' + REPO + '/archive/refs/heads/main.zip) · [README](' + REPO + '#readme)\n\n' +
  '## Pages\n\n| Page | What it covers |\n|---|---|\n' +
  '| [The Palette](The-Palette) | All ' + L.allColors().length + ' colours, the terminal colours, and what each one is for |\n' +
  '| [Colour Roles](Colour-Roles) | Which colour to use for backgrounds, text, links, errors and so on |\n' +
  '| [Rose Dawn](Rose-Dawn) | The light version: its colours, and where each port\'s light file is |\n' +
  CATALOG.map(function (g) { return '| [' + g.group + '](' + slug(g.group) + ') | Install steps for ' + g.items.map(function (i) { return i[0].replace(/ \(.*\)$/, ''); }).slice(0, 4).join(', ') + (g.items.length > 4 ? ' and ' + (g.items.length - 4) + ' more' : '') + ' |'; }).join('\n') + '\n' +
  '| [Using It in Your Own UI](Using-It-in-Your-Own-UI) | CSS, Tailwind, design tokens, and the rules that make a design look like E_DX Rose |\n' +
  '| [Making a Port](Making-a-Port) | How the ports are generated and checked, and how to add a new one |\n\n' +
  '## Credits\n\n- **[E_DX](https://github.com/Edx-X11)** (Edx-X11): creator of E_DX Rose.\n- Built with [Claude](https://claude.ai) (Anthropic).\n\nMIT licence. Inspired by [Nord](https://www.nordtheme.com/) and [Nordic](https://github.com/EliverLara/Nordic).\n';

let pal = '# The Palette\n\nEvery colour has an id (used in code and ports), a name and a job. Click any colour on the [palette page](' + SITE + ') to copy it.\n\n';
P.groups.forEach(function (g) {
  pal += '## ' + g.name + '\n\n' + g.about + '\n\n| | Name | Id | Hex | RGB | Use it for |\n|---|---|---|---|---|---|\n';
  g.colors.forEach(function (x) { pal += '| ' + sw(x.hex) + ' | **' + x.name + '** | `' + x.id + '` | `' + x.hex + '` | `' + L.rgb(x.hex).join(', ') + '` | ' + x.use + ' |\n'; });
  pal += '\n';
});
pal += '## Terminal colours (ANSI 16)\n\nEvery terminal port uses these.\n\n| Colour | Normal | Bright |\n|---|---|---|\n';
['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'].forEach(function (k) {
  const b = 'bright' + k[0].toUpperCase() + k.slice(1);
  pal += '| ' + k + ' | ' + sw(P.ansi[k]) + ' `' + P.ansi[k] + '` | ' + sw(P.ansi[b]) + ' `' + P.ansi[b] + '` |\n';
});
pal += '\n## Readability\n\nEvery text colour passes **WCAG AA (4.5:1)** on the main background (`night1`) and on panels (`night2`). Faint text (`petal0`) passes 3:1 and is for hints only. `storm` and `dusk` are fill colours, not text colours. The checks run on every change.\n';
pages['The-Palette'] = pal;

let roles = '# Colour Roles\n\nPorts don\'t pick colours one by one: they use these roles, so the palette reads the same in a terminal, an editor and a web page. Use the roles in your own designs too.\n\n| Role | Colour | Hex | Contrast on background | CSS variable |\n|---|---|---|---|---|\n';
Object.keys(P.roles).forEach(function (k) {
  roles += '| `' + k + '` | `' + P.roles[k] + '` | ' + sw(c[k]) + ' `' + c[k] + '` | ' + L.contrast(c[k], c.background).toFixed(2) + ':1 | `var(--edx-' + k.replace(/[A-Z]/g, function (m) { return '-' + m.toLowerCase(); }) + ')` |\n';
});
roles += '\n## The layers\n\n1. **Frame** (`night0`): title bars, gutters, the outermost edge.\n2. **Background** (`night1`): the page or editor.\n3. **Surface** (`night2`): cards, sidebars, panels.\n4. **Raised** (`night3`): hover, the selected row, the active line.\n5. **Border** (`night4`): lines between things, never text.\n';
pages['Colour-Roles'] = roles;

let dawn = '# Rose Dawn\n\n' + D.DAWN.description + '\n\n![The Rose Dawn palette](' + REPO + '/raw/main/ports/design/swatches-dawn.svg)\n\n' +
  'Every colour keeps its id, name and job from the dark palette; only the shade changes. So anything built on the [roles](Colour-Roles) works in both: swap `edx-rose.css` for `edx-rose-dawn.css` and the whole design turns light.\n\n' +
  '| Id | Name | Dark | Dawn | Contrast on the Dawn background |\n|---|---|---|---|---|\n' +
  L.allColors().map(function (x) { const d = D.DAWN.colors[x.id]; return '| `' + x.id + '` | ' + x.name + ' | ' + sw(x.hex) + ' `' + x.hex + '` | ' + sw(d) + ' `' + d + '` | ' + L.contrast(d, D.DAWN.colors.night1).toFixed(2) + ':1 |'; }).join('\n') + '\n\n' +
  '## Terminal colours\n\n| Colour | Normal | Bright |\n|---|---|---|\n' + ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'].map(function (k) { const b = 'bright' + k[0].toUpperCase() + k.slice(1); return '| ' + k + ' | ' + sw(D.DAWN.ansi[k]) + ' `' + D.DAWN.ansi[k] + '` | ' + sw(D.DAWN.ansi[b]) + ' `' + D.DAWN.ansi[b] + '` |'; }).join('\n') + '\n\n' +
  'In a light terminal, `black` is the dark text colour and `white` the light one, the other way round from the dark palette.\n\n' +
  '## Getting it\n\n' + D.RULE + '\n\n| Port | Rose Dawn |\n|---|---|\n' + D.WHERE.map(function (w) { return '| ' + w[0] + ' | ' + w[1] + ' |'; }).join('\n') + '\n\n' +
  '## Readability\n\nRose Dawn passes the same checks as the dark palette: every text colour is at least **4.5:1** on its background and panels, and buttons use white text on `bloom0`.\n';
pages['Rose-Dawn'] = dawn;

CATALOG.forEach(function (g) {
  let s = '# ' + g.group + '\n\nAll files are in [`ports/`](' + REPO + '/tree/main/ports). Each port below links to its folder.\n\n';
  g.items.forEach(function (i) {
    s += '## ' + i[0] + '\n\n**Files:** [`ports/' + i[1] + '`](' + REPO + '/tree/main/ports/' + i[1].split('/').map(encodeURIComponent).join('/') + ')\n\n' + i[2] + '\n\n';
  });
  s += 'Something not working, or a missing app? [Open an issue](' + REPO + '/issues).\n';
  pages[slug(g.group)] = s;
});

pages['Using-It-in-Your-Own-UI'] = '# Using It in Your Own UI\n\n## The quickest way: CSS variables\n\n```css\n@import url("' + SITE + 'edx-rose.css");\n\nbody   { background: var(--edx-background); color: var(--edx-text); }\n.card  { background: var(--edx-surface); border: 1px solid var(--edx-border); border-top: 3px solid var(--edx-accent); }\n.muted { color: var(--edx-text-muted); }\na      { color: var(--edx-link); }\nbutton { background: var(--edx-accent-strong); color: var(--edx-text-bright); }\n.error { color: var(--edx-error); }\n```\n\n' +
  'Every colour also has a variable by id: `var(--edx-night2)`, `var(--edx-bloom1)`, `var(--edx-sky)`.\n\n' +
  '## Other formats\n\n- **Tailwind CSS:** classes like `bg-edx-night1 text-edx-text border-edx-border` (see [Design and web](Design-and-web)).\n- **Sass / Less / JSON / design tokens:** same names, same values.\n- **Unity, Godot, Android, Compose, SwiftUI:** a colour class you drop into the project.\n\n' +
  '## Rules that make it look like E_DX Rose\n\n- Step backgrounds up from `night0` to `night3`; keep `night4` for borders.\n- Body text `petal2`, secondary `petal1`, hints `petal0`. `petal3` for headings and text on pink buttons.\n' +
  '- `bloom1` is the accent: links, focus, the active tab. `bloom0` fills buttons. `bloom2` for hover.\n- Weather colours mean something: `red` errors, `amber` warnings, `green` success, `blue`/`sky` information. Use `cyan` and `lilac` for code and charts.\n' +
  '- A thin `bloom1` bar along the top of a card is the E_DX signature (the panel and the weather apps both use it).\n';

pages['Making-a-Port'] = '# Making a Port\n\nNothing in `ports/` is edited by hand. `palette.json` is the source; each file in `build/ports/` turns it into one family of ports.\n\n```sh\nnode build/build.js        # remake ports/, README.md and the website\nnode build/build.js --check   # fail if anything is out of date (CI runs this)\npython3 tests/validate.py  # parse every port, read the .ase back, load the Vim theme in Vim, check contrast\n```\n\n' +
  '## Adding an app\n\n1. Add a function to the right file in `build/ports/` that returns `{ "ports/path/file": contents }`. Use the roles (`c.background`, `c.accent`…), not raw hex.\n2. Add a line to `build/catalog.js` with its name, folder and install steps. The README, website and this wiki are made from it.\n3. Run the two commands above and open a pull request.\n\n' +
  '## Changing a colour\n\nChange it in `palette.json` and rebuild. Every port changes with it, and the contrast checks tell you if text got hard to read.\n\n' +
  '## Updating this wiki\n\n```sh\ngit clone ' + REPO + '.wiki.git ../E_DX-Rose.wiki\nnode build/wiki.js ../E_DX-Rose.wiki\n```\n';

pages._Sidebar = '**' + P.name + '**\n\n- [Home](Home)\n- [The Palette](The-Palette)\n- [Colour Roles](Colour-Roles)\n- [Rose Dawn (light)](Rose-Dawn)\n\n**Ports**\n\n' +
  CATALOG.map(function (g) { return '- [' + g.group + '](' + slug(g.group) + ')'; }).join('\n') +
  '\n\n**More**\n\n- [Using It in Your Own UI](Using-It-in-Your-Own-UI)\n- [Making a Port](Making-a-Port)\n- [Palette page](' + SITE + ')\n';
pages._Footer = P.name + ' ' + P.version + ' · MIT · by [E_DX](https://github.com/Edx-X11)\n';

Object.keys(pages).forEach(function (n) { fs.writeFileSync(path.join(out, n + '.md'), pages[n]); });
console.log('Wrote ' + Object.keys(pages).length + ' wiki pages to ' + out);
