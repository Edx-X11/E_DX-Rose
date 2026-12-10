'use strict';
// Apps: Discord (Vencord / BetterDiscord), Firefox, Chrome/Edge/Brave, Spicetify (Spotify),
// Obsidian, Windows accent (.reg), btop, Starship, fzf, Fastfetch.
const L = require('../lib');
const { P, c, ansi, rgb, header, mix, alpha } = L;

function discord() {
  const v = {
    '--background-primary': c.background, '--background-secondary': c.surface, '--background-secondary-alt': c.frame, '--background-tertiary': c.frame,
    '--background-floating': c.frame, '--background-accent': c.accentStrong, '--background-modifier-hover': alpha(c.raised, 0.6), '--background-modifier-active': c.raised,
    '--background-modifier-selected': c.raised, '--background-modifier-accent': c.border, '--channeltextarea-background': c.surface,
    '--text-normal': c.text, '--text-muted': c.textMuted, '--text-link': c.link, '--header-primary': c.textBright, '--header-secondary': c.textMuted,
    '--interactive-normal': c.textMuted, '--interactive-hover': c.text, '--interactive-active': c.textBright, '--interactive-muted': c.textFaint,
    '--channels-default': c.textMuted, '--brand-experiment': c.accentStrong, '--brand-500': c.accentStrong, '--brand-560': c.bloom0,
    '--scrollbar-thin-thumb': c.border, '--scrollbar-auto-thumb': c.border, '--scrollbar-auto-track': c.surface,
    '--status-danger': c.danger, '--status-positive': c.success, '--status-warning': c.warning, '--mention-background': alpha(c.bloom1, 0.12),
    // Newer Discord (2024+) variable names
    '--bg-base-primary': c.background, '--bg-base-secondary': c.surface, '--bg-base-tertiary': c.frame, '--bg-surface-overlay': c.frame, '--bg-surface-raised': c.surface,
    '--bg-mod-subtle': alpha(c.raised, 0.6), '--bg-mod-strong': c.raised, '--bg-brand': c.accentStrong, '--text-default': c.text, '--text-subtle': c.textMuted,
    '--text-strong': c.textBright, '--text-brand': c.accent, '--border-subtle': c.border, '--border-faint': c.raised, '--chat-background-default': c.background,
    '--input-background-default': c.surface, '--control-brand-foreground': c.accent, '--app-frame-background': c.frame
  };
  const body = '.theme-dark, .theme-darker, .theme-midnight, :root {\n' + Object.keys(v).map(function (k) { return '  ' + k + ': ' + v[k] + ' !important;'; }).join('\n') + '\n}\n' +
    '::selection { background: ' + alpha(c.accentStrong, 0.55) + '; color: ' + c.textBright + '; }\n';
  return { 'apps/discord/EDX-Rose.theme.css': '/**\n * @name ' + P.name + '\n * @author ' + P.author + '\n * @version ' + P.version + '\n * @description ' + P.description + '\n * @source ' + P.homepage + '\n */\n\n' + body };
}

function browsers() {
  const ff = { manifest_version: 2, name: P.name, version: P.version, description: P.description,
    browser_specific_settings: { gecko: { id: 'edx-rose@edx-x11.github.io', strict_min_version: '91.0' } },
    theme: { colors: { frame: c.frame, frame_inactive: c.frame, tab_background_text: c.text, tab_selected: c.background, tab_text: c.textBright, tab_line: c.accent,
      tab_loading: c.accent, toolbar: c.background, toolbar_text: c.text, toolbar_field: c.surface, toolbar_field_text: c.text, toolbar_field_border: c.border,
      toolbar_field_focus: c.surface, toolbar_field_border_focus: c.accent, toolbar_field_highlight: c.accentStrong, toolbar_field_highlight_text: c.textBright,
      toolbar_top_separator: c.frame, toolbar_bottom_separator: c.border, toolbar_vertical_separator: c.border, popup: c.surface, popup_text: c.text,
      popup_border: c.border, popup_highlight: c.raised, popup_highlight_text: c.textBright, sidebar: c.surface, sidebar_text: c.text, sidebar_border: c.border,
      sidebar_highlight: c.raised, sidebar_highlight_text: c.textBright, icons: c.petal1, icons_attention: c.accent, ntp_background: c.background, ntp_text: c.text,
      button_background_hover: c.raised, button_background_active: c.border } } };
  const ch = { manifest_version: 3, name: P.name, version: P.version, description: P.description,
    theme: { colors: { frame: rgb(c.frame), frame_inactive: rgb(c.frame), frame_incognito: rgb(c.night0), toolbar: rgb(c.background), tab_text: rgb(c.textBright),
      tab_background_text: rgb(c.textMuted), bookmark_text: rgb(c.text), ntp_background: rgb(c.background), ntp_text: rgb(c.text), ntp_link: rgb(c.link),
      omnibox_background: rgb(c.surface), omnibox_text: rgb(c.text), toolbar_button_icon: rgb(c.petal1), button_background: rgb(c.raised) },
      tints: { buttons: [-1, -1, -1] } } };
  return { 'apps/firefox/manifest.json': JSON.stringify(ff, null, 2) + '\n', 'apps/chromium/manifest.json': JSON.stringify(ch, null, 2) + '\n' };
}

function spicetify() {
  const h = function (x) { return x.slice(1); };
  return { 'apps/spicetify/EDXRose/color.ini': header(';') + '[EDXRose]\ntext = ' + h(c.text) + '\nsubtext = ' + h(c.textMuted) + '\nmain = ' + h(c.background) + '\nsidebar = ' + h(c.frame) +
    '\nplayer = ' + h(c.frame) + '\ncard = ' + h(c.surface) + '\nshadow = ' + h(c.night0) + '\nselected-row = ' + h(c.petal1) + '\nbutton = ' + h(c.accent) + '\nbutton-active = ' + h(c.bloom2) +
    '\nbutton-disabled = ' + h(c.border) + '\ntab-active = ' + h(c.raised) + '\nnotification = ' + h(c.accentStrong) + '\nnotification-error = ' + h(c.danger) + '\nmisc = ' + h(c.border) +
    '\nhighlight = ' + h(c.raised) + '\nhighlight-elevated = ' + h(c.border) + '\n',
    'apps/spicetify/EDXRose/user.css': '/* ' + P.name + ' for Spicetify. color.ini does the work; this keeps scrollbars on palette. */\n::-webkit-scrollbar-thumb { background: ' + c.border + ' !important; }\n' };
}

function obsidian() {
  const v = { '--background-primary': c.background, '--background-primary-alt': c.surface, '--background-secondary': c.surface, '--background-secondary-alt': c.frame,
    '--background-modifier-border': c.border, '--background-modifier-hover': alpha(c.raised, 0.6), '--background-modifier-active-hover': c.raised,
    '--text-normal': c.text, '--text-muted': c.textMuted, '--text-faint': c.textFaint, '--text-accent': c.accent, '--text-accent-hover': c.bloom2,
    '--text-selection': alpha(c.accentStrong, 0.45), '--text-highlight-bg': alpha(c.amber, 0.3), '--interactive-accent': c.accentStrong,
    '--interactive-accent-hover': c.bloom0, '--interactive-normal': c.raised, '--interactive-hover': c.border, '--link-color': c.link, '--link-external-color': c.sky,
    '--h1-color': c.bloom1, '--h2-color': c.bloom2, '--h3-color': c.lilac, '--h4-color': c.sky, '--h5-color': c.cyan, '--h6-color': c.petal1,
    '--code-background': c.surface, '--code-normal': c.text, '--code-comment': c.textFaint, '--code-keyword': c.bloom1, '--code-string': c.green,
    '--code-function': c.sky, '--code-value': c.amber, '--code-property': c.bloom2, '--code-tag': c.red, '--code-operator': c.petal1, '--code-punctuation': c.textMuted,
    '--color-red': c.red, '--color-orange': c.amber, '--color-yellow': c.amber, '--color-green': c.green, '--color-cyan': c.cyan, '--color-blue': c.blue, '--color-purple': c.lilac, '--color-pink': c.bloom1,
    '--color-accent': c.accent, '--titlebar-background': c.frame, '--titlebar-background-focused': c.frame, '--tab-container-background': c.frame };
  return { 'apps/obsidian/EDX Rose/manifest.json': JSON.stringify({ name: P.name, version: P.version, minAppVersion: '1.0.0', author: P.author, authorUrl: 'https://github.com/Edx-X11' }, null, 2) + '\n',
    'apps/obsidian/EDX Rose/theme.css': '/* ' + P.name + ' ' + P.version + ' (' + P.homepage + ', MIT) */\n.theme-dark {\n' + Object.keys(v).map(function (k) { return '  ' + k + ': ' + v[k] + ';'; }).join('\n') + '\n}\n' };
}

function windowsAccent() {
  // AccentPalette is 8 colours x 4 bytes (R G B 00), light to dark
  const shades = [c.bloom2, c.bloom1, c.bloom1, c.accentStrong, c.bloom0, mix(c.bloom0, c.night1, 0.35), mix(c.bloom0, c.night1, 0.6), c.storm];
  const bytes = []; shades.forEach(function (h) { rgb(h).forEach(function (n) { bytes.push(n.toString(16).padStart(2, '0')); }); bytes.push('00'); });
  const abgr = function (h) { const v = rgb(h); return 'ff' + [v[2], v[1], v[0]].map(function (n) { return n.toString(16).padStart(2, '0'); }).join(''); };
  return { 'desktop/windows/EDX-Rose-accent.reg': 'Windows Registry Editor Version 5.00\r\n\r\n; ' + P.name + ' ' + P.version + ' accent colour for Windows 10/11. Double-click to apply, then sign out and in.\r\n; ' + P.homepage + '\r\n\r\n' +
    '[HKEY_CURRENT_USER\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Accent]\r\n"AccentPalette"=hex:' + bytes.join(',') + '\r\n"StartColorMenu"=dword:' + abgr(shades[5]) + '\r\n"AccentColorMenu"=dword:' + abgr(shades[3]) + '\r\n\r\n' +
    '[HKEY_CURRENT_USER\\Software\\Microsoft\\Windows\\DWM]\r\n"AccentColor"=dword:' + abgr(shades[3]) + '\r\n"ColorizationColor"=dword:c4' + abgr(shades[3]).slice(2) + '\r\n"ColorPrevalence"=dword:00000001\r\n' };
}

function cli() {
  const out = {};
  out['tools/btop/edx-rose.theme'] = header('#') + [['main_bg', c.background], ['main_fg', c.text], ['title', c.textBright], ['hi_fg', c.accent], ['selected_bg', c.raised], ['selected_fg', c.textBright],
    ['inactive_fg', c.textFaint], ['graph_text', c.textMuted], ['meter_bg', c.raised], ['proc_misc', c.cyan], ['cpu_box', c.bloom0], ['mem_box', c.lilac], ['net_box', c.sky], ['proc_box', c.bloom1],
    ['div_line', c.border], ['temp_start', c.green], ['temp_mid', c.amber], ['temp_end', c.red], ['cpu_start', c.bloom2], ['cpu_mid', c.bloom1], ['cpu_end', c.storm],
    ['free_start', c.green], ['free_mid', c.cyan], ['free_end', c.sky], ['cached_start', c.lilac], ['cached_mid', c.dusk], ['cached_end', c.dusk], ['available_start', c.amber], ['available_mid', c.amber], ['available_end', c.red],
    ['used_start', c.bloom2], ['used_mid', c.bloom1], ['used_end', c.storm], ['download_start', c.sky], ['download_mid', c.blue], ['download_end', c.lilac], ['upload_start', c.bloom2], ['upload_mid', c.bloom1], ['upload_end', c.red],
    ['process_start', c.cyan], ['process_mid', c.sky], ['process_end', c.bloom1]].map(function (x) { return 'theme[' + x[0] + ']="' + x[1] + '"'; }).join('\n') + '\n';
  out['tools/fzf/edx-rose.sh'] = header('#') + "export FZF_DEFAULT_OPTS=\"$FZF_DEFAULT_OPTS --color=bg:" + c.background + ",bg+:" + c.raised + ",fg:" + c.text + ",fg+:" + c.textBright +
    ",hl:" + c.bloom1 + ",hl+:" + c.bloom2 + ",info:" + c.textMuted + ",marker:" + c.green + ",prompt:" + c.accent + ",spinner:" + c.lilac + ",pointer:" + c.bloom1 + ",header:" + c.sky + ",border:" + c.border + ",gutter:" + c.background + "\"\n";
  out['tools/starship/edx-rose.toml'] = header('#') + '# Merge into ~/.config/starship.toml\npalette = "edx_rose"\n\n[palettes.edx_rose]\n' +
    L.allColors().map(function (x) { return x.id + ' = "' + x.hex + '"'; }).join('\n') + '\n\n[character]\nsuccess_symbol = "[❯](bold bloom1)"\nerror_symbol = "[❯](bold red)"\n\n[directory]\nstyle = "bold sky"\n\n[git_branch]\nstyle = "bold lilac"\n\n[git_status]\nstyle = "amber"\n';
  out['tools/fastfetch/edx-rose.jsonc'] = '// ' + P.name + ' ' + P.version + ' for fastfetch: fastfetch -c edx-rose.jsonc\n' + JSON.stringify({ $schema: 'https://github.com/fastfetch-cli/fastfetch/raw/dev/doc/json_schema.json',
    display: { color: { keys: '38;2;' + rgb(c.bloom1).join(';'), title: '38;2;' + rgb(c.bloom2).join(';'), separator: '38;2;' + rgb(c.textFaint).join(';') }, separator: '  ' },
    modules: ['title', 'separator', 'os', 'kernel', 'packages', 'shell', 'de', 'wm', 'terminal', 'cpu', 'gpu', 'memory', 'disk', 'break', 'colors'] }, null, 2) + '\n';
  return out;
}

module.exports = function () { return Object.assign({}, discord(), browsers(), spicetify(), obsidian(), windowsAccent(), cli()); };
