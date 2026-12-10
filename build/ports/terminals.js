'use strict';
// Terminals: Windows Terminal, Alacritty, Kitty, foot, WezTerm, Konsole, Xresources, iTerm2,
// GNOME Terminal, Termux, tmux.
const L = require('../lib');
const { P, c, ansi, ANSI_ORDER, rgb, noHash, header } = L;

module.exports = function () {
  const out = {};
  const name = P.name;

  out['terminals/windows-terminal/edx-rose.json'] = JSON.stringify({
    name: name, background: c.background, foreground: c.text, cursorColor: c.cursor, selectionBackground: c.border,
    black: ansi.black, red: ansi.red, green: ansi.green, yellow: ansi.yellow, blue: ansi.blue, purple: ansi.magenta, cyan: ansi.cyan, white: ansi.white,
    brightBlack: ansi.brightBlack, brightRed: ansi.brightRed, brightGreen: ansi.brightGreen, brightYellow: ansi.brightYellow,
    brightBlue: ansi.brightBlue, brightPurple: ansi.brightMagenta, brightCyan: ansi.brightCyan, brightWhite: ansi.brightWhite
  }, null, 2) + '\n';

  const n8 = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'];
  out['terminals/alacritty/edx-rose.toml'] = header('#') + '\n[colors.primary]\nbackground = "' + c.background + '"\nforeground = "' + c.text + '"\ndim_foreground = "' + c.textMuted + '"\n\n' +
    '[colors.cursor]\ntext = "' + c.background + '"\ncursor = "' + c.cursor + '"\n\n[colors.selection]\ntext = "' + c.textBright + '"\nbackground = "' + c.border + '"\n\n' +
    '[colors.normal]\n' + n8.map(function (k) { return k + ' = "' + ansi[k] + '"'; }).join('\n') + '\n\n[colors.bright]\n' +
    n8.map(function (k) { return k + ' = "' + ansi['bright' + k[0].toUpperCase() + k.slice(1)] + '"'; }).join('\n') + '\n';

  out['terminals/kitty/edx-rose.conf'] = header('#') + '\nforeground ' + c.text + '\nbackground ' + c.background + '\nselection_foreground ' + c.textBright +
    '\nselection_background ' + c.border + '\ncursor ' + c.cursor + '\ncursor_text_color ' + c.background + '\nurl_color ' + c.link +
    '\nactive_border_color ' + c.accent + '\ninactive_border_color ' + c.border + '\nactive_tab_foreground ' + c.background + '\nactive_tab_background ' + c.accent +
    '\ninactive_tab_foreground ' + c.textMuted + '\ninactive_tab_background ' + c.surface + '\ntab_bar_background ' + c.frame + '\nmark1_background ' + c.accent + '\n\n' +
    ANSI_ORDER.map(function (k, i) { return 'color' + i + ' ' + ansi[k]; }).join('\n') + '\n';

  out['terminals/foot/edx-rose.ini'] = header('#') + '\n[colors]\nforeground=' + noHash(c.text) + '\nbackground=' + noHash(c.background) +
    '\nselection-foreground=' + noHash(c.textBright) + '\nselection-background=' + noHash(c.border) + '\nurls=' + noHash(c.link) + '\n' +
    n8.map(function (k, i) { return 'regular' + i + '=' + noHash(ansi[k]); }).join('\n') + '\n' +
    n8.map(function (k, i) { return 'bright' + i + '=' + noHash(ansi['bright' + k[0].toUpperCase() + k.slice(1)]); }).join('\n') + '\n\n[cursor]\ncolor=' + noHash(c.background) + ' ' + noHash(c.cursor) + '\n';

  out['terminals/wezterm/edx-rose.toml'] = header('#') + '\n[colors]\nforeground = "' + c.text + '"\nbackground = "' + c.background + '"\ncursor_bg = "' + c.cursor +
    '"\ncursor_fg = "' + c.background + '"\ncursor_border = "' + c.cursor + '"\nselection_fg = "' + c.textBright + '"\nselection_bg = "' + c.border +
    '"\nscrollbar_thumb = "' + c.border + '"\nsplit = "' + c.border + '"\nansi = [' + ANSI_ORDER.slice(0, 8).map(function (k) { return '"' + ansi[k] + '"'; }).join(', ') +
    ']\nbrights = [' + ANSI_ORDER.slice(8).map(function (k) { return '"' + ansi[k] + '"'; }).join(', ') + ']\n\n[colors.tab_bar]\nbackground = "' + c.frame +
    '"\n\n[colors.tab_bar.active_tab]\nbg_color = "' + c.accent + '"\nfg_color = "' + c.background + '"\n\n[colors.tab_bar.inactive_tab]\nbg_color = "' + c.surface +
    '"\nfg_color = "' + c.textMuted + '"\n\n[metadata]\nname = "' + name + '"\nauthor = "' + P.author + '"\norigin_url = "' + P.homepage + '"\n';

  const konsole = function (key, hex) { return '[' + key + ']\nColor=' + rgb(hex).join(',') + '\n\n'; };
  let k = '[General]\nDescription=' + name + '\nOpacity=1\nWallpaper=\n\n' + konsole('Background', c.background) + konsole('BackgroundIntense', c.frame) +
    konsole('BackgroundFaint', c.background) + konsole('Foreground', c.text) + konsole('ForegroundIntense', c.textBright) + konsole('ForegroundFaint', c.textMuted);
  ANSI_ORDER.slice(0, 8).forEach(function (key, i) {
    k += konsole('Color' + i, ansi[key]) + konsole('Color' + i + 'Intense', ansi[ANSI_ORDER[i + 8]]) + konsole('Color' + i + 'Faint', L.mix(ansi[key], c.background, 0.35));
  });
  out['terminals/konsole/EDX-Rose.colorscheme'] = k;

  out['terminals/xresources/edx-rose.Xresources'] = header('!') + '\n*.foreground: ' + c.text + '\n*.background: ' + c.background + '\n*.cursorColor: ' + c.cursor + '\n' +
    ANSI_ORDER.map(function (key, i) { return '*.color' + i + ': ' + ansi[key]; }).join('\n') + '\n';

  const plistColor = function (hex) {
    const v = rgb(hex).map(function (x) { return (x / 255).toFixed(6); });
    return '\t<dict>\n\t\t<key>Alpha Component</key>\n\t\t<real>1</real>\n\t\t<key>Blue Component</key>\n\t\t<real>' + v[2] + '</real>\n\t\t<key>Color Space</key>\n\t\t<string>sRGB</string>\n\t\t<key>Green Component</key>\n\t\t<real>' + v[1] + '</real>\n\t\t<key>Red Component</key>\n\t\t<real>' + v[0] + '</real>\n\t</dict>\n';
  };
  let it = '<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">\n<plist version="1.0">\n<dict>\n';
  ANSI_ORDER.forEach(function (key, i) { it += '\t<key>Ansi ' + i + ' Color</key>\n' + plistColor(ansi[key]); });
  [['Background Color', c.background], ['Foreground Color', c.text], ['Bold Color', c.textBright], ['Cursor Color', c.cursor], ['Cursor Text Color', c.background],
    ['Selection Color', c.border], ['Selected Text Color', c.textBright], ['Link Color', c.link], ['Badge Color', c.accent], ['Tab Color', c.surface]].forEach(function (p) {
    it += '\t<key>' + p[0] + '</key>\n' + plistColor(p[1]);
  });
  out['terminals/iterm2/EDX-Rose.itermcolors'] = it + '</dict>\n</plist>\n';

  out['terminals/gnome-terminal/install.sh'] = '#!/bin/sh\n' + header('#', 'adds an "' + name + '" profile to GNOME Terminal') +
    'set -e\nID=$(uuidgen 2>/dev/null || cat /proc/sys/kernel/random/uuid)\nBASE=/org/gnome/terminal/legacy/profiles:\nLIST=$(dconf read $BASE/list | tr -d "[]\' ")\n' +
    'if [ -n "$LIST" ]; then NEW="[$(echo "$LIST" | sed "s/,/\', \'/g; s/^/\'/; s/$/\'/"), \'$ID\']"; else NEW="[\'$ID\']"; fi\n' +
    'dconf write $BASE/list "$NEW"\nP=$BASE/:$ID\ndconf write $P/visible-name "\'' + name + '\'"\ndconf write $P/use-theme-colors false\n' +
    'dconf write $P/background-color "\'' + c.background + '\'"\ndconf write $P/foreground-color "\'' + c.text + '\'"\n' +
    'dconf write $P/cursor-colors-set true\ndconf write $P/cursor-background-color "\'' + c.cursor + '\'"\ndconf write $P/cursor-foreground-color "\'' + c.background + '\'"\n' +
    'dconf write $P/highlight-colors-set true\ndconf write $P/highlight-background-color "\'' + c.border + '\'"\ndconf write $P/highlight-foreground-color "\'' + c.textBright + '\'"\n' +
    'dconf write $P/palette "[' + ANSI_ORDER.map(function (key) { return '\'' + ansi[key] + '\''; }).join(', ') + ']"\n' +
    'echo "Added the ' + name + ' profile. Pick it in GNOME Terminal\'s preferences."\n';

  out['terminals/termux/colors.properties'] = header('#') + 'foreground=' + c.text + '\nbackground=' + c.background + '\ncursor=' + c.cursor + '\n' +
    ANSI_ORDER.map(function (key, i) { return 'color' + i + '=' + ansi[key]; }).join('\n') + '\n';

  out['terminals/tmux/edx-rose.tmux.conf'] = header('#') + 'set -g status-style "bg=' + c.frame + ',fg=' + c.textMuted + '"\nset -g window-status-current-style "bg=' + c.accent + ',fg=' + c.background + ',bold"\n' +
    'set -g window-status-style "bg=' + c.surface + ',fg=' + c.textMuted + '"\nset -g pane-border-style "fg=' + c.border + '"\nset -g pane-active-border-style "fg=' + c.accent + '"\n' +
    'set -g message-style "bg=' + c.raised + ',fg=' + c.text + '"\nset -g mode-style "bg=' + c.border + ',fg=' + c.textBright + '"\nset -g status-left "#[bg=' + c.accent + ',fg=' + c.background + ',bold] #S #[default] "\n' +
    'set -g status-right "#[fg=' + c.textFaint + ']%H:%M #[fg=' + c.accent + ']%d %b "\nset -g clock-mode-colour "' + c.accent + '"\n';
  return out;
};
