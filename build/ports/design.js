'use strict';
// Design tools and game engines: GIMP/Inkscape/Krita/Aseprite (.gpl), Adobe (.ase), Paint.NET,
// Sketch, Procreate-style hex list, Affinity (via .ase), Unity (C# + editor swatch), Godot, swatch SVG.
const L = require('../lib');
const { P, c, rgb, allColors, header } = L;

function ase(cols) {
  // Adobe Swatch Exchange 1.0: a group with one RGB global colour per entry
  const blocks = [];
  const str = function (s) { const b = Buffer.alloc(2 + (s.length + 1) * 2); b.writeUInt16BE(s.length + 1, 0); for (let i = 0; i < s.length; i++) b.writeUInt16BE(s.charCodeAt(i), 2 + i * 2); return b; };
  const block = function (type, body) { const h = Buffer.alloc(6); h.writeUInt16BE(type, 0); h.writeUInt32BE(body.length, 2); return Buffer.concat([h, body]); };
  blocks.push(block(0xc001, str(P.name)));
  cols.forEach(function (x) {
    const v = rgb(x.hex), f = Buffer.alloc(4 + 12 + 2);
    f.write('RGB ', 0, 'ascii');
    for (let i = 0; i < 3; i++) f.writeFloatBE(v[i] / 255, 4 + i * 4);
    f.writeUInt16BE(0, 16); // global
    blocks.push(block(0x0001, Buffer.concat([str(x.name + ' (' + x.id + ')'), f])));
  });
  blocks.push(block(0xc002, Buffer.alloc(0)));
  const head = Buffer.alloc(12);
  head.write('ASEF', 0, 'ascii'); head.writeUInt16BE(1, 4); head.writeUInt16BE(0, 6); head.writeUInt32BE(blocks.length, 8);
  return Buffer.concat([head].concat(blocks));
}

function swatchSvg(cols) {
  const w = 1200, cell = 140, gap = 12, perRow = 7, top = 110;
  const rows = Math.ceil(cols.length / perRow);
  const h = top + rows * (cell + 56) + 30;
  let s = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" font-family="Segoe UI, Ubuntu, Helvetica, Arial, sans-serif">\n' +
    '  <title>' + P.name + ' palette</title>\n  <rect width="100%" height="100%" rx="18" fill="' + c.frame + '"/>\n  <rect x="0" y="0" width="100%" height="6" rx="3" fill="' + c.accent + '"/>\n' +
    '  <text x="40" y="62" font-size="34" font-weight="700" fill="' + c.textBright + '">' + P.name + '</text>\n' +
    '  <text x="40" y="90" font-size="16" fill="' + c.textMuted + '">' + cols.length + ' colours · v' + P.version + '</text>\n';
  const x0 = (w - (perRow * cell + (perRow - 1) * gap)) / 2;
  cols.forEach(function (col, i) {
    const x = x0 + (i % perRow) * (cell + gap), y = top + Math.floor(i / perRow) * (cell + 56);
    s += '  <g>\n    <rect x="' + x + '" y="' + y + '" width="' + cell + '" height="' + (cell - 30) + '" rx="10" fill="' + col.hex + '" stroke="' + c.border + '"/>\n' +
      '    <text x="' + (x + 4) + '" y="' + (y + cell - 8) + '" font-size="15" font-weight="600" fill="' + c.text + '">' + col.id + '</text>\n' +
      '    <text x="' + (x + 4) + '" y="' + (y + cell + 12) + '" font-size="13" fill="' + c.textMuted + '" font-family="Consolas, monospace">' + col.hex + '</text>\n  </g>\n';
  });
  return s + '</svg>\n';
}

module.exports = function () {
  const cols = allColors();
  const out = {};
  out['design/gimp/EDX-Rose.gpl'] = 'GIMP Palette\nName: ' + P.name + '\nColumns: 5\n# ' + P.homepage + ' (MIT)\n' +
    cols.map(function (x) { const v = rgb(x.hex); return v.map(function (n) { return String(n).padStart(3); }).join(' ') + '\t' + x.name + ' (' + x.id + ')'; }).join('\n') + '\n';
  out['design/adobe/EDX-Rose.ase'] = ase(cols);
  out['design/paint.net/EDX-Rose.txt'] = '; ' + P.name + ' ' + P.version + ' palette for Paint.NET (' + P.homepage + ', MIT)\n; Copy to Documents\\paint.net App Files\\Palettes\n' +
    cols.map(function (x) { return 'FF' + x.hex.slice(1).toUpperCase(); }).join('\n') + '\n';
  out['design/sketch/EDX-Rose.sketchpalette'] = JSON.stringify({ compatibleVersion: '2.0', pluginVersion: '2.22',
    colors: cols.map(function (x) { const v = rgb(x.hex); return { name: x.name, red: +(v[0] / 255).toFixed(4), green: +(v[1] / 255).toFixed(4), blue: +(v[2] / 255).toFixed(4), alpha: 1 }; }) }, null, 2) + '\n';
  out['design/hex/EDX-Rose.hex'] = cols.map(function (x) { return x.hex.slice(1); }).join('\n') + '\n';
  out['design/swatches.svg'] = swatchSvg(cols);
  out['engines/unity/EDXRose.cs'] = header('//') + '// Drop into Assets/ (any folder). Use EDXRose.Night1, EDXRose.Accent, ... from C#.\n// Works in normal Unity scripts and UdonSharp field values (Color is supported there).\nusing UnityEngine;\n\npublic static class EDXRose\n{\n' +
    cols.map(function (x) { const v = rgb(x.hex); const nm = x.id[0].toUpperCase() + x.id.slice(1); return '    /// <summary>' + x.name + ': ' + x.use + '</summary>\n    public static readonly Color ' + nm + ' = new Color(' + v.map(function (n) { return (n / 255).toFixed(4) + 'f'; }).join(', ') + ', 1f);'; }).join('\n') + '\n\n' +
    Object.keys(P.roles).map(function (r) { const t = P.roles[r]; return '    public static Color ' + r[0].toUpperCase() + r.slice(1) + ' => ' + t[0].toUpperCase() + t.slice(1) + ';'; }).join('\n') + '\n}\n';
  out['engines/unity/README.md'] = '# ' + P.name + ' for Unity\n\n`EDXRose.cs` gives you every colour as a `UnityEngine.Color`. For UdonSharp (VRChat worlds) static fields are not allowed in your own behaviours, so copy the hex values into serialized `Color` fields or use `EDXRose-UdonSharp.txt`, which lists them ready to paste.\n';
  out['engines/unity/EDXRose-UdonSharp.txt'] = '// ' + P.name + ' ' + P.version + ': paste into an UdonSharpBehaviour as serialized fields\n' +
    cols.map(function (x) { const v = rgb(x.hex); return '[SerializeField] private Color ' + x.id + ' = new Color(' + v.map(function (n) { return (n / 255).toFixed(4) + 'f'; }).join(', ') + ', 1f);'; }).join('\n') + '\n';
  out['engines/godot/edx_rose.gd'] = header('#') + '# Godot 4: add as an autoload named EDXRose, then use EDXRose.night1, EDXRose.accent, ...\nextends Node\n\n' +
    cols.map(function (x) { return 'const ' + x.id + ' := Color("' + x.hex + '") # ' + x.name; }).join('\n') + '\n\n' +
    Object.keys(P.roles).map(function (r) { return 'const ' + r.replace(/[A-Z]/g, function (m) { return '_' + m.toLowerCase(); }) + ' := ' + P.roles[r]; }).join('\n') + '\n';
  return out;
};
module.exports.ase = ase;
