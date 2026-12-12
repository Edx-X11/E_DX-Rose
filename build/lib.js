'use strict';
// Shared helpers for the port generators. Every port is made from palette.json, so a colour
// changed there changes everywhere.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const BASE = fs.readFileSync(path.join(ROOT, 'palette.json'), 'utf8');
const P = JSON.parse(BASE);
const VARIANTS = P.variants || [];

// c.night1 -> '#160c12', c.text -> role lookup
const c = {};
const ansi = {};
// Which variant the ports are being made for: null is the dark original, 'dawn' the light one.
// P, c and ansi are changed in place, so every generator (which reads them) follows along.
const state = { variant: null, light: false };
function useVariant(id) {
  const base = JSON.parse(BASE);
  const v = id ? VARIANTS.find(function (x) { return x.id === id; }) : null;
  if (id && !v) throw new Error('No variant ' + id + ' in palette.json');
  P.name = v ? v.name : base.name; P.slug = v ? v.slug : base.slug; P.description = v ? v.description : base.description;
  P.groups.forEach(function (g, gi) { g.colors.forEach(function (x, xi) { x.hex = v && v.colors[x.id] ? v.colors[x.id] : base.groups[gi].colors[xi].hex; }); });
  Object.keys(ansi).forEach(function (k) { delete ansi[k]; });
  Object.assign(ansi, v ? v.ansi : base.ansi);
  P.ansi = ansi;
  Object.keys(c).forEach(function (k) { delete c[k]; });
  P.groups.forEach(function (g) { g.colors.forEach(function (x) { c[x.id] = x.hex; }); });
  Object.keys(P.roles).forEach(function (r) { c[r] = c[P.roles[r]]; });
  // text on a filled accent button: the bright petal on dark, white on light
  c.onAccent = v && v.light ? '#ffffff' : c.textBright;
  state.variant = id || null; state.light = !!(v && v.light);
}
useVariant(null);
const ANSI_ORDER = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white',
  'brightBlack', 'brightRed', 'brightGreen', 'brightYellow', 'brightBlue', 'brightMagenta', 'brightCyan', 'brightWhite'];

function rgb(hex) { return [1, 3, 5].map(function (i) { return parseInt(hex.slice(i, i + 2), 16); }); }
function hexOf(r, g, b) { return '#' + [r, g, b].map(function (v) { return Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0'); }).join(''); }
// Mixes a into b: t = 0 gives a, 1 gives b
function mix(a, b, t) { const x = rgb(a), y = rgb(b); return hexOf(x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t); }
// #rrggbb + alpha 0..1 -> #rrggbbaa
function alpha(hex, a) { return hex + Math.round(a * 255).toString(16).padStart(2, '0'); }
function rgbStr(hex) { return rgb(hex).join(','); }
function noHash(hex) { return hex.slice(1); }
function luminance(hex) {
  const v = rgb(hex).map(function (x) { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); });
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
}
function contrast(a, b) { const x = luminance(a), y = luminance(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
function allColors() { const out = []; P.groups.forEach(function (g) { g.colors.forEach(function (x) { out.push(Object.assign({ group: g.name }, x)); }); }); return out; }
function header(comment, extra) {
  return comment + ' ' + P.name + ' ' + P.version + (extra ? ': ' + extra : '') + '\n' + comment + ' ' + P.homepage + ' (MIT). Made by build/build.js from palette.json.\n';
}

module.exports = { P: P, c: c, ansi: ansi, state: state, useVariant: useVariant, VARIANTS: VARIANTS, ANSI_ORDER: ANSI_ORDER, rgb: rgb, hexOf: hexOf, mix: mix, alpha: alpha, rgbStr: rgbStr, noHash: noHash,
  luminance: luminance, contrast: contrast, allColors: allColors, header: header, ROOT: ROOT };
