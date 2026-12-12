'use strict';
// Apps: Discord (Vencord / BetterDiscord), Firefox, Chrome/Edge/Brave, Spicetify (Spotify),
// Obsidian, Windows accent (.reg), btop, Starship, fzf, Fastfetch.
const L = require('../lib');
const { P, c, ansi, rgb, header, mix, alpha } = L;

function discord() {
  const rgba = function (hex, a) { return 'rgba(' + rgb(hex).join(', ') + ', ' + a + ')'; };
  // Discord renames its colour variables often: this sets the old names, the 2024 names and the
  // 2025 "visual refresh" names, for the dark, darker and midnight themes.
  const v = {
    // surfaces, see-through so the E_DX Rose background shows behind them
    '--background-base-lowest': rgba(c.frame, 0.72), '--background-base-lower': rgba(c.background, 0.62), '--background-base-low': rgba(c.surface, 0.62),
    '--background-surface-high': rgba(c.surface, 0.9), '--background-surface-higher': rgba(c.raised, 0.92), '--background-surface-highest': c.raised,
    '--background-primary': rgba(c.background, 0.62), '--background-secondary': rgba(c.surface, 0.62), '--background-secondary-alt': rgba(c.frame, 0.72),
    '--background-tertiary': rgba(c.frame, 0.72), '--background-floating': c.frame, '--background-nested-floating': c.surface,
    '--bg-base-primary': rgba(c.background, 0.62), '--bg-base-secondary': rgba(c.surface, 0.62), '--bg-base-tertiary': rgba(c.frame, 0.72),
    '--bg-surface-overlay': c.frame, '--bg-surface-raised': c.surface, '--bg-overlay-1': rgba(c.surface, 0.6), '--bg-overlay-2': rgba(c.surface, 0.6), '--bg-overlay-3': rgba(c.surface, 0.6),
    '--bg-overlay-4': rgba(c.frame, 0.7), '--bg-overlay-5': rgba(c.frame, 0.7), '--bg-overlay-6': rgba(c.frame, 0.7), '--bg-overlay-chat': 'transparent', '--bg-overlay-home': 'transparent',
    '--chat-background': 'transparent', '--chat-background-default': 'transparent', '--home-background': 'transparent', '--app-background-frame': rgba(c.frame, 0.72),
    '--app-frame-background': rgba(c.frame, 0.72), '--app-frame-border': rgba(c.border, 0.6), '--modal-background': c.surface, '--modal-footer-background': c.frame,
    '--input-background': rgba(c.frame, 0.85), '--input-background-default': rgba(c.frame, 0.85), '--channeltextarea-background': rgba(c.surface, 0.92),
    '--card-primary-bg': rgba(c.surface, 0.85), '--card-secondary-bg': rgba(c.raised, 0.85), '--user-profile-overlay-background': rgba(c.surface, 0.9),
    '--background-message-hover': rgba(c.raised, 0.35), '--background-message-highlight': rgba(c.bloom1, 0.12), '--background-mentioned': rgba(c.amber, 0.1),
    '--background-modifier-hover': rgba(c.raised, 0.55), '--background-modifier-active': rgba(c.raised, 0.8), '--background-modifier-selected': rgba(c.raised, 0.9),
    '--background-modifier-accent': rgba(c.border, 0.8), '--background-mod-subtle': rgba(c.raised, 0.45), '--background-mod-normal': rgba(c.raised, 0.7), '--background-mod-strong': c.raised,
    '--bg-mod-faint': rgba(c.raised, 0.3), '--bg-mod-subtle': rgba(c.raised, 0.45), '--bg-mod-strong': c.raised, '--bg-brand': c.accentStrong, '--background-accent': c.accentStrong,
    // text and icons
    '--text-default': c.text, '--text-normal': c.text, '--text-strong': c.textBright, '--text-subtle': c.textMuted, '--text-muted': c.textMuted, '--text-low-contrast': c.textFaint,
    '--header-primary': c.textBright, '--header-secondary': c.textMuted, '--text-link': c.link, '--text-brand': c.accent, '--text-positive': c.success, '--text-warning': c.warning, '--text-danger': c.error,
    '--channels-default': c.textMuted, '--channel-icon': c.textFaint, '--icon-default': c.petal1, '--icon-muted': c.textFaint, '--icon-strong': c.textBright, '--icon-subtle': c.textMuted,
    '--interactive-normal': c.petal1, '--interactive-hover': c.text, '--interactive-active': c.textBright, '--interactive-muted': c.textFaint, '--interactive-text-default': c.petal1,
    '--interactive-text-hover': c.text, '--interactive-text-active': c.textBright, '--interactive-icon-default': c.petal1, '--interactive-icon-hover': c.text, '--interactive-icon-active': c.textBright,
    '--mention-foreground': c.bloom2, '--mention-background': rgba(c.bloom1, 0.16), '--control-brand-foreground': c.accent, '--control-brand-foreground-new': c.accent,
    // the brand scale (buttons, toggles, unread pills) goes rose
    '--brand-experiment': c.accentStrong, '--brand-experiment-560': c.bloom0, '--brand-500': c.accentStrong, '--brand-560': c.bloom0, '--brand-600': c.storm, '--brand-360': c.bloom1, '--brand-400': c.bloom1,
    '--button-filled-brand-background': c.accentStrong, '--button-filled-brand-background-hover': c.bloom0, '--button-filled-brand-text': c.onAccent,
    '--button-secondary-background': c.raised, '--button-secondary-background-hover': c.border,
    // lines, status, scrollbars
    '--border-faint': rgba(c.border, 0.5), '--border-subtle': rgba(c.border, 0.8), '--border-normal': c.border, '--border-strong': c.petal0,
    '--status-positive': c.success, '--status-positive-background': c.success, '--status-warning': c.warning, '--status-warning-background': c.warning,
    '--status-danger': c.danger, '--status-danger-background': c.danger, '--green-360': c.success, '--red-400': c.red, '--yellow-300': c.amber,
    '--scrollbar-thin-thumb': c.border, '--scrollbar-auto-thumb': c.border, '--scrollbar-auto-track': 'transparent', '--scrollbar-auto-scrollbar-color-thumb': c.border,
    // Vencord's Spotify player uses this for its progress bar and buttons
    '--vc-spotify-green': c.bloom1
  };
  const css = [];
  css.push('/* ---- Your background. Swap the gradient for a picture if you like:\n   --edx-bg: url("https://example.com/your-picture.jpg") center / cover fixed; */');
  css.push(':root {\n  --edx-bg:\n    radial-gradient(1200px 700px at 12% -10%, ' + rgba(c.bloom0, 0.38) + ', transparent 60%),\n    radial-gradient(900px 600px at 105% 15%, ' + rgba(c.dusk, 0.28) + ', transparent 60%),\n    radial-gradient(1100px 800px at 60% 120%, ' + rgba(c.storm, 0.26) + ', transparent 60%),\n    linear-gradient(160deg, ' + c.background + ' 0%, ' + c.frame + ' 100%);\n}');
  css.push('#app-mount, #app-mount > [class*="appMount"], [class*="appAsidePanelWrapper"] { background: var(--edx-bg) !important; background-attachment: fixed !important; }');
  css.push((L.state.light ? ':root, .theme-light, .visual-refresh.theme-light' : ':root, .theme-dark, .theme-darker, .theme-midnight, .visual-refresh, .visual-refresh.theme-dark, .visual-refresh.theme-midnight') + ' {\n' +
    Object.keys(v).map(function (k) { return '  ' + k + ': ' + v[k] + ' !important;'; }).join('\n') + '\n}');
  css.push('::selection { background: ' + rgba(c.accentStrong, 0.55) + '; color: ' + c.textBright + '; }');
  css.push('/* E_DX signature: a rose bar along the top of panels */\n[class*="userPopout"], [class*="userProfileInner"], [class*="outer_"][class*="user-profile"], [class*="focusLock"] [role="dialog"] { border-top: 3px solid ' + c.accent + ' !important; }');
  css.push('/* ---- Spotify player (Vencord / Equicord SpotifyControls): an E_DX card that wraps the player */\n' +
    '#vc-spotify-player {\n  margin: 6px 8px 4px !important;\n  padding: 10px 10px 8px !important;\n  border-radius: 10px !important;\n  border: 1px solid ' + rgba(c.border, 0.9) + ' !important;\n  border-top: 3px solid ' + c.accent + ' !important;\n' +
    '  background: linear-gradient(135deg, ' + rgba(c.raised, 0.92) + ', ' + rgba(c.surface, 0.92) + ' 55%, ' + rgba(c.storm, 0.35) + ') !important;\n  box-shadow: 0 6px 20px ' + rgba(c.night0, 0.55) + ' !important;\n  overflow: hidden;\n}\n' +
    '#vc-spotify-player img, #vc-spotify-album-image { border-radius: 6px !important; box-shadow: 0 0 0 1px ' + rgba(c.bloom1, 0.35) + ' !important; }\n' +
    '#vc-spotify-song-title, #vc-spotify-player [class*="song-title"] { color: ' + c.textBright + ' !important; font-weight: 600 !important; }\n' +
    '#vc-spotify-player [class*="artist"], #vc-spotify-player [class*="album"], #vc-spotify-titles a { color: ' + c.petal1 + ' !important; }\n' +
    '#vc-spotify-player [class*="time"] { color: ' + c.textMuted + ' !important; font-variant-numeric: tabular-nums; }\n' +
    '#vc-spotify-player button, .vc-spotify-button { color: ' + c.petal1 + ' !important; border-radius: 6px !important; }\n' +
    '#vc-spotify-player button:hover, .vc-spotify-button:hover { color: ' + c.textBright + ' !important; background: ' + rgba(c.bloom1, 0.16) + ' !important; }\n' +
    '#vc-spotify-player [class*="button-active"], .vc-spotify-button-active { color: ' + c.bloom1 + ' !important; }\n' +
    '#vc-spotify-progress-bar [class*="bar"] { background: ' + rgba(c.border, 0.9) + ' !important; }\n' +
    '#vc-spotify-progress-bar [class*="barFill"], #vc-spotify-progress-bar [class*="fill"] { background: linear-gradient(90deg, ' + c.bloom0 + ', ' + c.bloom1 + ') !important; }\n' +
    '#vc-spotify-progress-bar [class*="grabber"] { background: ' + c.bloom2 + ' !important; border-color: ' + c.bloom1 + ' !important; }');
  css.push('/* BetterDiscord SpotifyControls (DevilBro) */\n[class*="spotify-controls"], .spotify-controls { border-top: 3px solid ' + c.accent + ' !important; border-radius: 10px !important;\n  background: linear-gradient(135deg, ' + rgba(c.raised, 0.92) + ', ' + rgba(c.surface, 0.92) + ') !important; }\n' +
    '[class*="spotify-controls"] [class*="bar-fill"], [class*="spotify-controls"] [class*="barFill"] { background: ' + c.bloom1 + ' !important; }');
  css.push('/* the account panel under it matches */\nsection[class*="panels_"] { background: ' + rgba(c.frame, 0.85) + ' !important; border-top: 1px solid ' + rgba(c.border, 0.8) + ' !important; }');
  return { 'apps/discord/EDX-Rose.theme.css': '/**\n * @name ' + P.name + '\n * @author ' + P.author + '\n * @version ' + P.version + '\n * @description ' + P.description +
    ' Covers the Spotify player (Vencord/Equicord SpotifyControls, BetterDiscord SpotifyControls).\n * @source ' + P.homepage + '\n */\n\n' + css.join('\n\n') + '\n' };
}

function browsers() {
  const ff = { manifest_version: 2, name: P.name, version: P.version, description: P.description,
    browser_specific_settings: { gecko: { id: 'edx-rose@edx-x11.github.io', strict_min_version: '140.0',
      // a theme sends nothing anywhere; Mozilla asks every new add-on to say so
      data_collection_permissions: { required: ['none'] } },
      // Firefox for Android added data_collection_permissions in 142 (desktop in 140)
      gecko_android: { strict_min_version: '142.0' } },
    theme: { colors: { frame: c.frame, frame_inactive: c.frame, tab_background_text: c.text, tab_selected: c.background, tab_text: c.textBright, tab_line: c.accent,
      tab_loading: c.accent, toolbar: c.background, toolbar_text: c.text, toolbar_field: c.surface, toolbar_field_text: c.text, toolbar_field_border: c.border,
      toolbar_field_focus: c.surface, toolbar_field_border_focus: c.accent, toolbar_field_highlight: c.accentStrong, toolbar_field_highlight_text: c.onAccent,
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
