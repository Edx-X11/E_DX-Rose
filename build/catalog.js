'use strict';
// Every port, where its files are, and how to install it. README.md and the website are both
// made from this list, so they never disagree.
module.exports = [
  { group: 'Terminals', items: [
    ['Windows Terminal', 'terminals/windows-terminal', 'Settings → Open JSON file. Paste the contents of `edx-rose.json` into the `"schemes"` list, then set `"colorScheme": "E_DX Rose"` on a profile (or under `profiles.defaults`).'],
    ['Alacritty', 'terminals/alacritty', 'Save `edx-rose.toml` next to `alacritty.toml` and add `import = ["~/.config/alacritty/edx-rose.toml"]` (or `[general] import = [...]` on 0.14+).'],
    ['Kitty', 'terminals/kitty', 'Copy `edx-rose.conf` to `~/.config/kitty/themes/` and run `kitten themes --reload-in=all "E_DX Rose"`, or add `include themes/edx-rose.conf` to `kitty.conf`.'],
    ['WezTerm', 'terminals/wezterm', 'Copy `edx-rose.toml` to `~/.config/wezterm/colors/` and set `config.color_scheme = "E_DX Rose"`.'],
    ['Konsole (KDE)', 'terminals/konsole', 'Copy `EDX-Rose.colorscheme` to `~/.local/share/konsole/`, then Settings → Edit Current Profile → Appearance → E_DX Rose.'],
    ['GNOME Terminal / Ptyxis', 'terminals/gnome-terminal', 'Run `bash install.sh`. It makes a new profile called E_DX Rose and changes nothing else.'],
    ['foot', 'terminals/foot', 'Add `include=~/.config/foot/edx-rose.ini` to `foot.ini`.'],
    ['iTerm2', 'terminals/iterm2', 'Settings → Profiles → Colors → Color Presets → Import, pick `EDX-Rose.itermcolors`, then choose it.'],
    ['Xresources (xterm, urxvt, st)', 'terminals/xresources', 'Add `#include "edx-rose.Xresources"` to `~/.Xresources` and run `xrdb -merge ~/.Xresources`.'],
    ['Termux', 'terminals/termux', 'Copy `colors.properties` to `~/.termux/` and run `termux-reload-settings`.'],
    ['tmux', 'terminals/tmux', 'Add `source-file ~/.config/tmux/edx-rose.tmux.conf` to `tmux.conf` (status bar, panes, messages).']
  ] },
  { group: 'Desktops', items: [
    ['KDE Plasma', 'desktop/kde-plasma', 'Copy `EDXRose.colors` to `~/.local/share/color-schemes/`, then System Settings → Colors & Themes → Colors → E_DX Rose. Or run `plasma-apply-colorscheme EDXRose`.'],
    ['GTK 4 / libadwaita (GNOME apps)', 'desktop/gtk', 'Copy `gtk-4.0/gtk.css` to `~/.config/gtk-4.0/gtk.css` and use the dark style (Rose Dawn: `gtk-dawn.css`, light style). Back up any `gtk.css` you already have first.'],
    ['GTK 3', 'desktop/gtk', 'Copy `gtk-3.0/gtk.css` to `~/.config/gtk-3.0/gtk.css`. Works best with the adw-gtk3-dark theme (Rose Dawn: `gtk-dawn.css` with adw-gtk3).'],
    ['Windows 10 / 11 accent', 'desktop/windows', 'Double-click `EDX-Rose-accent.reg`, then sign out and back in. Works with Windows in dark or light mode (Settings → Personalisation → Colours).']
  ] },
  { group: 'Editors and dev tools', items: [
    ['VS Code (and VSCodium, Cursor)', 'editors/vscode', 'Copy the folder to `~/.vscode/extensions/edx-rose`, restart, then Preferences: Color Theme → E_DX Rose. `npx @vscode/vsce package` makes a .vsix.'],
    ['JetBrains IDEs', 'editors/jetbrains', 'Settings → Editor → Color Scheme → ⚙ → Import Scheme → `EDX_Rose.icls`. Pair it with the Darcula UI (Rose Dawn: `EDX_Rose_Dawn.icls` with the Light UI).'],
    ['Vim / Neovim', 'editors/vim', 'Copy `colors/edx-rose.vim` to `~/.vim/colors/` (Neovim: `~/.config/nvim/colors/`), then `set termguicolors` and `colorscheme edx-rose`.'],
    ['Sublime Text', 'editors/sublime-text', 'Copy `EDX Rose.sublime-color-scheme` to your Packages/User folder and pick it in UI: Select Color Scheme.'],
    ['Helix', 'editors/helix', 'Copy `edx_rose.toml` to `~/.config/helix/themes/` and set `theme = "edx_rose"`.'],
    ['Zed', 'editors/zed', 'Copy `edx-rose.json` to `~/.config/zed/themes/` and choose E_DX Rose in the theme picker.'],
    ['Emacs', 'editors/emacs', 'Put `edx-rose-theme.el` on `custom-theme-load-path` and run `(load-theme \'edx-rose t)`.'],
    ['Notepad++', 'editors/notepad++', 'Copy `EDX Rose.xml` to `%AppData%\\Notepad++\\themes\\`, restart, then Settings → Style Configurator → E_DX Rose.'],
    ['bat', 'tools/bat', 'Copy `EDX Rose.tmTheme` to `$(bat --config-dir)/themes/`, run `bat cache --build`, then `--theme="EDX Rose"`.'],
    ['delta (git diffs)', 'tools/delta', 'Include `edx-rose.gitconfig` from `~/.gitconfig` and set `[delta] features = edx-rose`. Needs the bat theme above.'],
    ['btop', 'tools/btop', 'Copy `edx-rose.theme` to `~/.config/btop/themes/` and pick it in the options menu.'],
    ['fzf', 'tools/fzf', 'Add `source /path/to/edx-rose.sh` to your shell start-up file.'],
    ['Starship prompt', 'tools/starship', 'Merge `edx-rose.toml` into `~/.config/starship.toml`.'],
    ['fastfetch', 'tools/fastfetch', 'Run `fastfetch -c /path/to/edx-rose.jsonc`, or copy it to `~/.config/fastfetch/config.jsonc`.']
  ] },
  { group: 'Design and web', items: [
    ['CSS variables', 'web/css', '`<link rel="stylesheet" href="edx-rose.css">`, then `color: var(--edx-text); background: var(--edx-background);`.'],
    ['Sass / SCSS', 'web/scss', '`@use "edx-rose" as edx;` then `edx.$edx-accent`. A `$edx-rose` map is there for loops.'],
    ['Less', 'web/less', '`@import "edx-rose.less";` then `@edx-accent`.'],
    ['Tailwind CSS v4', 'web/tailwind', '`@import "tailwindcss"; @import "./edx-rose.theme.css";` then classes like `bg-edx-night1 text-edx-text border-edx-border`.'],
    ['Tailwind CSS v3', 'web/tailwind', '`presets: [require("./edx-rose.preset.js")]` in `tailwind.config.js`; same class names.'],
    ['JSON (any app or script)', 'web/json', '`edx-rose.json` has every colour as hex and RGB, with names, groups, roles and the ANSI 16.'],
    ['Design tokens (Figma, Penpot)', 'design/tokens', '`edx-rose.tokens.json` uses the W3C design-token format: import it with Tokens Studio for Figma, Penpot or Style Dictionary.'],
    ['Adobe (Photoshop, Illustrator, InDesign) and Affinity', 'design/adobe', 'Swatches panel → Import Swatches → `EDX-Rose.ase`. Affinity: Swatches → Import Palette.'],
    ['GIMP, Inkscape, Krita, Aseprite, Blender', 'design/gimp', 'Import `EDX-Rose.gpl` as a palette (Inkscape: copy to `~/.config/inkscape/palettes/`).'],
    ['Paint.NET', 'design/paint.net', 'Copy `EDX-Rose.txt` to `Documents\\paint.net App Files\\Palettes`.'],
    ['Sketch', 'design/sketch', 'Load `EDX-Rose.sketchpalette` with the Sketch Palettes plugin.'],
    ['Procreate / anything that takes hex', 'design/hex', '`EDX-Rose.hex` is one hex per line. `swatches.svg` is the picture of the palette.'],
    ['Unity (and UdonSharp)', 'engines/unity', 'Drop `EDXRose.cs` into Assets for `EDXRose.Night1`, `EDXRose.Accent`… For UdonSharp, paste the fields from `EDXRose-UdonSharp.txt`.'],
    ['Godot 4', 'engines/godot', 'Add `edx_rose.gd` as an autoload called EDXRose, then `EDXRose.accent`.'],
    ['Android (XML)', 'mobile/android', 'Copy `colors.xml` to `res/values/`, then `@color/edx_accent`.'],
    ['Jetpack Compose', 'mobile/compose', 'Copy `EdxRose.kt` into your app and use `EdxRose.accent`.'],
    ['SwiftUI', 'mobile/swiftui', 'Copy `EDXRose.swift` into your app and use `EDXRose.accent`.']
  ] },
  { group: 'Apps', items: [
    ['Discord (Vencord, BetterDiscord, Equicord)', 'apps/discord', 'Copy `EDX-Rose.theme.css` into your client mod\'s themes folder and turn it on. Covers the old, 2024 and 2025 (visual refresh) colour names, on the Dark, Darker and Midnight themes, with a rose-glow background. The Spotify player (Vencord/Equicord **SpotifyControls**, or BetterDiscord SpotifyControls) becomes an E_DX card with a rose progress bar. To use your own picture, set `--edx-bg` at the top of the file to `url("...") center / cover fixed`.'],
    ['Firefox', 'apps/firefox', 'Releases include `EDX-Rose-<version>-firefox.xpi`, signed by Mozilla when the repository has its add-ons key: open it in Firefox and click Add, and it stays installed. To try it without that: `about:debugging` → This Firefox → Load Temporary Add-on → `manifest.json`.'],
    ['Chrome, Edge, Brave, Vivaldi', 'apps/chromium', '`chrome://extensions` → Developer mode → Load unpacked → pick the `chromium` folder.'],
    ['Spotify (Spicetify)', 'apps/spicetify', 'Copy the `EDXRose` folder to `spicetify config-dir`/Themes, then `spicetify config current_theme EDXRose color_scheme EDXRose && spicetify apply`.'],
    ['Obsidian', 'apps/obsidian', 'Copy the `EDX Rose` folder to `<vault>/.obsidian/themes/`, then Settings → Appearance → Themes → E_DX Rose. It follows Obsidian\'s mode: dark is E_DX Rose, light is Rose Dawn.']
  ] }
];
