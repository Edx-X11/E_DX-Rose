'use strict';
// Desktops: KDE Plasma colour scheme, GTK 3 / GTK 4 (libadwaita) colours, and a Plasma look note.
const L = require('../lib');
const { P, c, rgb, mix } = L;

module.exports = function () {
  const out = {};
  const r = function (hex) { return rgb(hex).join(','); };
  // A KDE colour group: backgrounds, foregrounds and decorations
  const group = function (name, bg, alt, fg) {
    return '[' + name + ']\nBackgroundAlternate=' + r(alt) + '\nBackgroundNormal=' + r(bg) + '\nDecorationFocus=' + r(c.accent) + '\nDecorationHover=' + r(c.link) +
      '\nForegroundActive=' + r(c.accent) + '\nForegroundInactive=' + r(c.textMuted) + '\nForegroundLink=' + r(c.link) + '\nForegroundNegative=' + r(c.error) +
      '\nForegroundNeutral=' + r(c.warning) + '\nForegroundNormal=' + r(fg || c.text) + '\nForegroundPositive=' + r(c.success) + '\nForegroundVisited=' + r(c.lilac) + '\n\n';
  };
  let k = '[ColorEffects:Disabled]\nColor=' + r(c.surface) + '\nColorAmount=0\nColorEffect=0\nContrastAmount=0.65\nContrastEffect=1\nIntensityAmount=0.1\nIntensityEffect=2\n\n' +
    '[ColorEffects:Inactive]\nChangeSelectionColor=true\nColor=' + r(c.background) + '\nColorAmount=0.025\nColorEffect=2\nContrastAmount=0.1\nContrastEffect=2\nEnable=false\nIntensityAmount=0\nIntensityEffect=0\n\n';
  k += group('Colors:Button', c.raised, c.surface);
  k += group('Colors:Complementary', c.frame, c.surface);
  k += group('Colors:Header', c.frame, c.surface);
  k += group('Colors:Header][Inactive', c.frame, c.surface);
  k += group('Colors:Selection', c.accentStrong, mix(c.accentStrong, c.background, 0.3), c.onAccent);
  k += group('Colors:Tooltip', c.surface, c.raised);
  k += group('Colors:View', c.background, c.surface);
  k += group('Colors:Window', c.surface, c.raised);
  k += '[General]\nColorScheme=EDXRose\nName=' + P.name + '\nshadeSortColumn=true\n\n[KDE]\ncontrast=4\n\n[WM]\nactiveBackground=' + r(c.frame) + '\nactiveBlend=' + r(c.accent) +
    '\nactiveForeground=' + r(c.text) + '\ninactiveBackground=' + r(c.frame) + '\ninactiveBlend=' + r(c.border) + '\ninactiveForeground=' + r(c.textFaint) + '\n';
  out['desktop/kde-plasma/EDXRose.colors'] = k;

  const define = function (pairs) { return pairs.map(function (p) { return '@define-color ' + p[0] + ' ' + p[1] + ';'; }).join('\n') + '\n'; };
  const adw = [['accent_color', c.accent], ['accent_bg_color', c.accentStrong], ['accent_fg_color', c.onAccent],
    ['destructive_color', c.error], ['destructive_bg_color', c.danger], ['destructive_fg_color', '#ffffff'],
    ['success_color', c.success], ['success_bg_color', mix(c.success, c.background, 0.45)], ['success_fg_color', c.textBright],
    ['warning_color', c.warning], ['warning_bg_color', mix(c.warning, c.background, 0.45)], ['warning_fg_color', c.textBright],
    ['error_color', c.error], ['error_bg_color', c.danger], ['error_fg_color', '#ffffff'],
    ['window_bg_color', c.background], ['window_fg_color', c.text], ['view_bg_color', c.background], ['view_fg_color', c.text],
    ['headerbar_bg_color', c.frame], ['headerbar_fg_color', c.text], ['headerbar_border_color', c.border], ['headerbar_backdrop_color', c.frame], ['headerbar_shade_color', 'rgba(0,0,0,0.36)'],
    ['sidebar_bg_color', c.surface], ['sidebar_fg_color', c.text], ['sidebar_backdrop_color', c.surface], ['sidebar_shade_color', 'rgba(0,0,0,0.25)'],
    ['card_bg_color', c.surface], ['card_fg_color', c.text], ['card_shade_color', 'rgba(0,0,0,0.36)'],
    ['dialog_bg_color', c.surface], ['dialog_fg_color', c.text], ['popover_bg_color', c.surface], ['popover_fg_color', c.text], ['popover_shade_color', 'rgba(0,0,0,0.25)'],
    ['thumbnail_bg_color', c.surface], ['thumbnail_fg_color', c.text], ['shade_color', 'rgba(0,0,0,0.36)'], ['scrollbar_outline_color', 'rgba(0,0,0,0.5)']];
  out['desktop/gtk/gtk-4.0/gtk.css'] = L.header('/*', 'GTK 4 / libadwaita colours') .replace(/\n$/, '') + ' */\n' +
    '/* Copy to ~/.config/gtk-4.0/gtk.css and use the ' + (L.state.light ? 'light style (default).' : 'dark style (prefer-dark).') + ' */\n' + define(adw);
  out['desktop/gtk/gtk-3.0/gtk.css'] = L.header('/*', 'GTK 3 colours for Adwaita / adw-gtk3').replace(/\n$/, '') + ' */\n' +
    '/* Copy to ~/.config/gtk-3.0/gtk.css. Works best with the ' + (L.state.light ? 'adw-gtk3' : 'adw-gtk3-dark') + ' theme. */\n' + define(adw.concat([
      ['theme_bg_color', c.surface], ['theme_fg_color', c.text], ['theme_base_color', c.background], ['theme_text_color', c.text],
      ['theme_selected_bg_color', c.accentStrong], ['theme_selected_fg_color', c.onAccent], ['insensitive_bg_color', c.surface], ['insensitive_fg_color', c.textFaint],
      ['borders', c.border], ['unfocused_borders', c.border]]));
  return out;
};
