'use strict';
// Design and web: CSS, SCSS, Less, Tailwind (v3 preset and v4 theme), JSON, design tokens,
// Android, SwiftUI, Jetpack Compose.
const L = require('../lib');
const { P, c, allColors, header } = L;

module.exports = function () {
  const out = {};
  const cols = allColors();
  const roles = Object.keys(P.roles);
  const kebab = function (s) { return s.replace(/[A-Z]/g, function (m) { return '-' + m.toLowerCase(); }); };

  out['web/css/edx-rose.css'] = header('/*').replace(/\n$/, '') + ' */\n:root {\n' +
    cols.map(function (x) { return '  --edx-' + x.id + ': ' + x.hex + '; /* ' + x.name + ': ' + x.use + ' */'; }).join('\n') + '\n\n  /* Roles */\n' +
    roles.map(function (r) { return '  --edx-' + kebab(r) + ': var(--edx-' + P.roles[r] + ');'; }).join('\n') + '\n}\n';
  out['web/scss/_edx-rose.scss'] = header('//') + cols.map(function (x) { return '$edx-' + x.id + ': ' + x.hex + '; // ' + x.name; }).join('\n') + '\n\n' +
    roles.map(function (r) { return '$edx-' + kebab(r) + ': $edx-' + P.roles[r] + ';'; }).join('\n') + '\n\n$edx-rose: (\n' +
    cols.map(function (x) { return '  "' + x.id + '": ' + x.hex; }).join(',\n') + '\n);\n';
  out['web/less/edx-rose.less'] = header('//') + cols.map(function (x) { return '@edx-' + x.id + ': ' + x.hex + ';'; }).join('\n') + '\n\n' +
    roles.map(function (r) { return '@edx-' + kebab(r) + ': @edx-' + P.roles[r] + ';'; }).join('\n') + '\n';
  const tw = {};
  cols.forEach(function (x) { tw[x.id] = x.hex; });
  roles.forEach(function (r) { tw[kebab(r)] = c[r]; });
  out['web/tailwind/edx-rose.preset.js'] = header('//', 'Tailwind CSS v3 preset') + '// tailwind.config.js: presets: [require("./edx-rose.preset.js")] then use bg-edx-night1, text-edx-text...\n' +
    'module.exports = {\n  theme: {\n    extend: {\n      colors: {\n        edx: ' + JSON.stringify(tw, null, 2).replace(/\n/g, '\n        ') + '\n      }\n    }\n  }\n};\n';
  out['web/tailwind/edx-rose.theme.css'] = header('/*', 'Tailwind CSS v4 theme').replace(/\n$/, '') + ' */\n/* @import "tailwindcss"; @import "./edx-rose.theme.css"; then bg-edx-night1, text-edx-text... */\n@theme {\n' +
    Object.keys(tw).map(function (k) { return '  --color-edx-' + k + ': ' + tw[k] + ';'; }).join('\n') + '\n}\n';
  const json = { name: P.name, version: P.version, colors: {}, roles: {}, ansi: P.ansi };
  cols.forEach(function (x) { json.colors[x.id] = { hex: x.hex, rgb: L.rgb(x.hex), name: x.name, group: x.group, use: x.use }; });
  roles.forEach(function (r) { json.roles[r] = { color: P.roles[r], hex: c[r] }; });
  out['web/json/edx-rose.json'] = JSON.stringify(json, null, 2) + '\n';
  // W3C Design Tokens format (also read by Tokens Studio for Figma, Style Dictionary, Penpot)
  const tokens = { 'edx-rose': { $description: P.description } };
  P.groups.forEach(function (g) {
    tokens['edx-rose'][g.id] = { $description: g.about };
    g.colors.forEach(function (x) { tokens['edx-rose'][g.id][x.id] = { $type: 'color', $value: x.hex, $description: x.name + ': ' + x.use }; });
  });
  tokens['edx-rose'].role = {};
  roles.forEach(function (r) {
    const g = P.groups.find(function (gr) { return gr.colors.some(function (x) { return x.id === P.roles[r]; }); });
    tokens['edx-rose'].role[r] = { $type: 'color', $value: '{edx-rose.' + g.id + '.' + P.roles[r] + '}' };
  });
  out['design/tokens/edx-rose.tokens.json'] = JSON.stringify(tokens, null, 2) + '\n';

  out['mobile/android/colors.xml'] = '<?xml version="1.0" encoding="utf-8"?>\n<!-- ' + P.name + ' ' + P.version + ' (' + P.homepage + ', MIT) -->\n<resources>\n' +
    cols.map(function (x) { return '    <color name="edx_' + x.id + '">' + x.hex + '</color>'; }).join('\n') + '\n' +
    roles.map(function (r) { return '    <color name="edx_' + kebab(r).replace(/-/g, '_') + '">@color/edx_' + P.roles[r] + '</color>'; }).join('\n') + '\n</resources>\n';
  const swiftHex = function (hex) { const v = L.rgb(hex); return 'Color(red: ' + (v[0] / 255).toFixed(4) + ', green: ' + (v[1] / 255).toFixed(4) + ', blue: ' + (v[2] / 255).toFixed(4) + ')'; };
  out['mobile/swiftui/EDXRose.swift'] = header('//') + 'import SwiftUI\n\npublic enum EDXRose {\n' +
    cols.map(function (x) { return '    /// ' + x.name + ': ' + x.use + '\n    public static let ' + x.id + ' = ' + swiftHex(x.hex); }).join('\n') + '\n\n' +
    roles.map(function (r) { return '    public static let ' + r + ' = ' + P.roles[r]; }).join('\n') + '\n}\n';
  out['mobile/compose/EdxRose.kt'] = header('//') + 'package dev.edx.rose\n\nimport androidx.compose.ui.graphics.Color\n\nobject EdxRose {\n' +
    cols.map(function (x) { return '    /** ' + x.name + ': ' + x.use + ' */\n    val ' + x.id + ' = Color(0xFF' + x.hex.slice(1).toUpperCase() + ')'; }).join('\n') + '\n\n' +
    roles.map(function (r) { return '    val ' + r + ' = ' + P.roles[r]; }).join('\n') + '\n}\n';
  return out;
};
