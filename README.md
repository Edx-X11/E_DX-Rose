<!-- Made by build/build.js from palette.json and build/catalog.js. Edit those, not this file. -->
<p align="center"><img src="ports/design/swatches.svg" alt="The E_DX Rose palette" width="900"></p>

<h1 align="center">E_DX Rose</h1>
<p align="center">A warm, dark rose palette: deep rose-black backgrounds, soft blush text and weather-coloured signals. Made for the EDX Live Weather apps and E_DX SCREEN TERMINAL PLUS.<br><b><a href="https://edx-x11.github.io/E_DX-Rose/">See the palette and copy colours</a></b></p>

E_DX Rose started as the theme of the E_DX weather app and EDX Screen Terminal Plus. It is a dark rose palette: night backgrounds with a hint of plum, soft petal text, bloom pinks for anything you can click, and weather colours (storm, amber, green, sky…) for status and syntax. Like [Nord](https://www.nordtheme.com/), it is one palette with many ports, so your terminal, editor, desktop, browser and your own designs can all match.

It also comes in a light version, **E_DX Rose Dawn**: soft blush backgrounds, deep plum text and rose accents, made for daytime. See [Rose Dawn (light)](#rose-dawn-light).

## Contents

- [The palette](#the-palette)
- [Rose Dawn (light)](#rose-dawn-light)
- [Roles: which colour to use for what](#roles-which-colour-to-use-for-what)
- [Ports](#ports)
  - [Terminals](#terminals)
  - [Desktops](#desktops)
  - [Editors and dev tools](#editors-and-dev-tools)
  - [Design and web](#design-and-web)
  - [Apps](#apps)
- [Using it in your own UI](#using-it-in-your-own-ui)
- [Making changes](#making-changes)
- [Credits](#credits)
- [Licence](#licence)

## The palette

### Night

Backgrounds, from the deepest frame to raised surfaces and borders.

| | Name | Hex | RGB | Use it for |
|---|---|---|---|---|
| <img src="https://img.shields.io/badge/-0f080c-0f080c?style=flat-square" alt="#0f080c" height="18"> | **Deep Night** `night0` | `#0f080c` | `15, 8, 12` | Outer frame, title bars, terminal and editor gutters |
| <img src="https://img.shields.io/badge/-160c12-160c12?style=flat-square" alt="#160c12" height="18"> | **Night** `night1` | `#160c12` | `22, 12, 18` | Main background |
| <img src="https://img.shields.io/badge/-24131b-24131b?style=flat-square" alt="#24131b" height="18"> | **Panel** `night2` | `#24131b` | `36, 19, 27` | Panels, cards, sidebars, inactive tabs |
| <img src="https://img.shields.io/badge/-331a26-331a26?style=flat-square" alt="#331a26" height="18"> | **Raised** `night3` | `#331a26` | `51, 26, 38` | Buttons, hover, selection, active line |
| <img src="https://img.shields.io/badge/-4a2735-4a2735?style=flat-square" alt="#4a2735" height="18"> | **Border** `night4` | `#4a2735` | `74, 39, 53` | Borders, dividers, scrollbars, inactive controls |

### Petal

Text, from quiet comments to the brightest highlight.

| | Name | Hex | RGB | Use it for |
|---|---|---|---|---|
| <img src="https://img.shields.io/badge/-9e8c99-9e8c99?style=flat-square" alt="#9e8c99" height="18"> | **Fog** `petal0` | `#9e8c99` | `158, 140, 153` | Comments, placeholders, disabled text |
| <img src="https://img.shields.io/badge/-b9a0a7-b9a0a7?style=flat-square" alt="#b9a0a7" height="18"> | **Dim** `petal1` | `#b9a0a7` | `185, 160, 167` | Secondary text, captions, line numbers |
| <img src="https://img.shields.io/badge/-f1dfe3-f1dfe3?style=flat-square" alt="#f1dfe3" height="18"> | **Ink** `petal2` | `#f1dfe3` | `241, 223, 227` | Main text |
| <img src="https://img.shields.io/badge/-fff4f6-fff4f6?style=flat-square" alt="#fff4f6" height="18"> | **Bright** `petal3` | `#fff4f6` | `255, 244, 246` | Selected and emphasised text |

### Bloom

The rose accents that make it E_DX.

| | Name | Hex | RGB | Use it for |
|---|---|---|---|---|
| <img src="https://img.shields.io/badge/-c46b78-c46b78?style=flat-square" alt="#c46b78" height="18"> | **Deep Rose** `bloom0` | `#c46b78` | `196, 107, 120` | Primary buttons, active toggles, focus fill |
| <img src="https://img.shields.io/badge/-e7a3ad-e7a3ad?style=flat-square" alt="#e7a3ad" height="18"> | **Rose** `bloom1` | `#e7a3ad` | `231, 163, 173` | Headings, accent bars, cursor, keywords |
| <img src="https://img.shields.io/badge/-f3c1c9-f3c1c9?style=flat-square" alt="#f3c1c9" height="18"> | **Blush** `bloom2` | `#f3c1c9` | `243, 193, 201` | Links, highlights |

### Weather

Signal colours, named after the weather board's conditions.

| | Name | Hex | RGB | Use it for |
|---|---|---|---|---|
| <img src="https://img.shields.io/badge/-c45478-c45478?style=flat-square" alt="#c45478" height="18"> | **Storm** `storm` | `#c45478` | `196, 84, 120` | Danger buttons and fills (crashes, delete) |
| <img src="https://img.shields.io/badge/-ec7a98-ec7a98?style=flat-square" alt="#ec7a98" height="18"> | **Thunder** `red` | `#ec7a98` | `236, 122, 152` | Errors, deletions |
| <img src="https://img.shields.io/badge/-f0a359-f0a359?style=flat-square" alt="#f0a359" height="18"> | **Sunset** `amber` | `#f0a359` | `240, 163, 89` | Warnings, numbers, modified |
| <img src="https://img.shields.io/badge/-8fd6a5-8fd6a5?style=flat-square" alt="#8fd6a5" height="18"> | **Clear** `green` | `#8fd6a5` | `143, 214, 165` | Success, strings, additions |
| <img src="https://img.shields.io/badge/-78c2c0-78c2c0?style=flat-square" alt="#78c2c0" height="18"> | **Mist** `cyan` | `#78c2c0` | `120, 194, 192` | Types, info |
| <img src="https://img.shields.io/badge/-6694d9-6694d9?style=flat-square" alt="#6694d9" height="18"> | **Rain** `blue` | `#6694d9` | `102, 148, 217` | Functions, information |
| <img src="https://img.shields.io/badge/-8cb0e8-8cb0e8?style=flat-square" alt="#8cb0e8" height="18"> | **Sky** `sky` | `#8cb0e8` | `140, 176, 232` | Bright blue, properties |
| <img src="https://img.shields.io/badge/-b9a0f0-b9a0f0?style=flat-square" alt="#b9a0f0" height="18"> | **Lilac** `lilac` | `#b9a0f0` | `185, 160, 240` | Constants, panel messages |
| <img src="https://img.shields.io/badge/-8c6bc7-8c6bc7?style=flat-square" alt="#8c6bc7" height="18"> | **Dusk** `dusk` | `#8c6bc7` | `140, 107, 199` | Night-time accent, decorators |
| <img src="https://img.shields.io/badge/-e0e6f5-e0e6f5?style=flat-square" alt="#e0e6f5" height="18"> | **Snow** `snow` | `#e0e6f5` | `224, 230, 245` | Cool white, operators |

### Terminal colours (ANSI 16)

| | Normal | | Bright |
|---|---|---|---|
| black | <img src="https://img.shields.io/badge/-24131b-24131b?style=flat-square" alt="#24131b" height="18"> `#24131b` | brightBlack | <img src="https://img.shields.io/badge/-8a7682-8a7682?style=flat-square" alt="#8a7682" height="18"> `#8a7682` |
| red | <img src="https://img.shields.io/badge/-ec7a98-ec7a98?style=flat-square" alt="#ec7a98" height="18"> `#ec7a98` | brightRed | <img src="https://img.shields.io/badge/-f59ab2-f59ab2?style=flat-square" alt="#f59ab2" height="18"> `#f59ab2` |
| green | <img src="https://img.shields.io/badge/-8fd6a5-8fd6a5?style=flat-square" alt="#8fd6a5" height="18"> `#8fd6a5` | brightGreen | <img src="https://img.shields.io/badge/-a9e4bb-a9e4bb?style=flat-square" alt="#a9e4bb" height="18"> `#a9e4bb` |
| yellow | <img src="https://img.shields.io/badge/-f0a359-f0a359?style=flat-square" alt="#f0a359" height="18"> `#f0a359` | brightYellow | <img src="https://img.shields.io/badge/-f5c07f-f5c07f?style=flat-square" alt="#f5c07f" height="18"> `#f5c07f` |
| blue | <img src="https://img.shields.io/badge/-6694d9-6694d9?style=flat-square" alt="#6694d9" height="18"> `#6694d9` | brightBlue | <img src="https://img.shields.io/badge/-8cb0e8-8cb0e8?style=flat-square" alt="#8cb0e8" height="18"> `#8cb0e8` |
| magenta | <img src="https://img.shields.io/badge/-e7a3ad-e7a3ad?style=flat-square" alt="#e7a3ad" height="18"> `#e7a3ad` | brightMagenta | <img src="https://img.shields.io/badge/-f3c1c9-f3c1c9?style=flat-square" alt="#f3c1c9" height="18"> `#f3c1c9` |
| cyan | <img src="https://img.shields.io/badge/-78c2c0-78c2c0?style=flat-square" alt="#78c2c0" height="18"> `#78c2c0` | brightCyan | <img src="https://img.shields.io/badge/-9ad9d6-9ad9d6?style=flat-square" alt="#9ad9d6" height="18"> `#9ad9d6` |
| white | <img src="https://img.shields.io/badge/-f1dfe3-f1dfe3?style=flat-square" alt="#f1dfe3" height="18"> `#f1dfe3` | brightWhite | <img src="https://img.shields.io/badge/-fff4f6-fff4f6?style=flat-square" alt="#fff4f6" height="18"> `#fff4f6` |

## Rose Dawn (light)

<p align="center"><img src="ports/design/swatches-dawn.svg" alt="The E_DX Rose Dawn palette" width="900"></p>

The light version of E_DX Rose: soft blush backgrounds, deep plum text and rose accents, made for daytime. Every colour keeps its id and its job; only the shade changes, so a design made with the roles works in both.

| Id | Name | Dark | Dawn |
|---|---|---|---|
| `night0` | Deep Night | <img src="https://img.shields.io/badge/-0f080c-0f080c?style=flat-square" alt="#0f080c" height="18"> `#0f080c` | <img src="https://img.shields.io/badge/-efe2e5-efe2e5?style=flat-square" alt="#efe2e5" height="18"> `#efe2e5` |
| `night1` | Night | <img src="https://img.shields.io/badge/-160c12-160c12?style=flat-square" alt="#160c12" height="18"> `#160c12` | <img src="https://img.shields.io/badge/-fbf4f5-fbf4f5?style=flat-square" alt="#fbf4f5" height="18"> `#fbf4f5` |
| `night2` | Panel | <img src="https://img.shields.io/badge/-24131b-24131b?style=flat-square" alt="#24131b" height="18"> `#24131b` | <img src="https://img.shields.io/badge/-f5e9ec-f5e9ec?style=flat-square" alt="#f5e9ec" height="18"> `#f5e9ec` |
| `night3` | Raised | <img src="https://img.shields.io/badge/-331a26-331a26?style=flat-square" alt="#331a26" height="18"> `#331a26` | <img src="https://img.shields.io/badge/-ecd9de-ecd9de?style=flat-square" alt="#ecd9de" height="18"> `#ecd9de` |
| `night4` | Border | <img src="https://img.shields.io/badge/-4a2735-4a2735?style=flat-square" alt="#4a2735" height="18"> `#4a2735` | <img src="https://img.shields.io/badge/-dcc0c7-dcc0c7?style=flat-square" alt="#dcc0c7" height="18"> `#dcc0c7` |
| `petal0` | Fog | <img src="https://img.shields.io/badge/-9e8c99-9e8c99?style=flat-square" alt="#9e8c99" height="18"> `#9e8c99` | <img src="https://img.shields.io/badge/-8a7180-8a7180?style=flat-square" alt="#8a7180" height="18"> `#8a7180` |
| `petal1` | Dim | <img src="https://img.shields.io/badge/-b9a0a7-b9a0a7?style=flat-square" alt="#b9a0a7" height="18"> `#b9a0a7` | <img src="https://img.shields.io/badge/-6a5160-6a5160?style=flat-square" alt="#6a5160" height="18"> `#6a5160` |
| `petal2` | Ink | <img src="https://img.shields.io/badge/-f1dfe3-f1dfe3?style=flat-square" alt="#f1dfe3" height="18"> `#f1dfe3` | <img src="https://img.shields.io/badge/-3a2430-3a2430?style=flat-square" alt="#3a2430" height="18"> `#3a2430` |
| `petal3` | Bright | <img src="https://img.shields.io/badge/-fff4f6-fff4f6?style=flat-square" alt="#fff4f6" height="18"> `#fff4f6` | <img src="https://img.shields.io/badge/-22121a-22121a?style=flat-square" alt="#22121a" height="18"> `#22121a` |
| `bloom0` | Deep Rose | <img src="https://img.shields.io/badge/-c46b78-c46b78?style=flat-square" alt="#c46b78" height="18"> `#c46b78` | <img src="https://img.shields.io/badge/-933f53-933f53?style=flat-square" alt="#933f53" height="18"> `#933f53` |
| `bloom1` | Rose | <img src="https://img.shields.io/badge/-e7a3ad-e7a3ad?style=flat-square" alt="#e7a3ad" height="18"> `#e7a3ad` | <img src="https://img.shields.io/badge/-a24a5f-a24a5f?style=flat-square" alt="#a24a5f" height="18"> `#a24a5f` |
| `bloom2` | Blush | <img src="https://img.shields.io/badge/-f3c1c9-f3c1c9?style=flat-square" alt="#f3c1c9" height="18"> `#f3c1c9` | <img src="https://img.shields.io/badge/-8a3449-8a3449?style=flat-square" alt="#8a3449" height="18"> `#8a3449` |
| `storm` | Storm | <img src="https://img.shields.io/badge/-c45478-c45478?style=flat-square" alt="#c45478" height="18"> `#c45478` | <img src="https://img.shields.io/badge/-b0365e-b0365e?style=flat-square" alt="#b0365e" height="18"> `#b0365e` |
| `red` | Thunder | <img src="https://img.shields.io/badge/-ec7a98-ec7a98?style=flat-square" alt="#ec7a98" height="18"> `#ec7a98` | <img src="https://img.shields.io/badge/-b8384f-b8384f?style=flat-square" alt="#b8384f" height="18"> `#b8384f` |
| `amber` | Sunset | <img src="https://img.shields.io/badge/-f0a359-f0a359?style=flat-square" alt="#f0a359" height="18"> `#f0a359` | <img src="https://img.shields.io/badge/-9a5a0f-9a5a0f?style=flat-square" alt="#9a5a0f" height="18"> `#9a5a0f` |
| `green` | Clear | <img src="https://img.shields.io/badge/-8fd6a5-8fd6a5?style=flat-square" alt="#8fd6a5" height="18"> `#8fd6a5` | <img src="https://img.shields.io/badge/-28744a-28744a?style=flat-square" alt="#28744a" height="18"> `#28744a` |
| `cyan` | Mist | <img src="https://img.shields.io/badge/-78c2c0-78c2c0?style=flat-square" alt="#78c2c0" height="18"> `#78c2c0` | <img src="https://img.shields.io/badge/-24706e-24706e?style=flat-square" alt="#24706e" height="18"> `#24706e` |
| `blue` | Rain | <img src="https://img.shields.io/badge/-6694d9-6694d9?style=flat-square" alt="#6694d9" height="18"> `#6694d9` | <img src="https://img.shields.io/badge/-3461ad-3461ad?style=flat-square" alt="#3461ad" height="18"> `#3461ad` |
| `sky` | Sky | <img src="https://img.shields.io/badge/-8cb0e8-8cb0e8?style=flat-square" alt="#8cb0e8" height="18"> `#8cb0e8` | <img src="https://img.shields.io/badge/-3767b3-3767b3?style=flat-square" alt="#3767b3" height="18"> `#3767b3` |
| `lilac` | Lilac | <img src="https://img.shields.io/badge/-b9a0f0-b9a0f0?style=flat-square" alt="#b9a0f0" height="18"> `#b9a0f0` | <img src="https://img.shields.io/badge/-7350b8-7350b8?style=flat-square" alt="#7350b8" height="18"> `#7350b8` |
| `dusk` | Dusk | <img src="https://img.shields.io/badge/-8c6bc7-8c6bc7?style=flat-square" alt="#8c6bc7" height="18"> `#8c6bc7` | <img src="https://img.shields.io/badge/-6b47a6-6b47a6?style=flat-square" alt="#6b47a6" height="18"> `#6b47a6` |
| `snow` | Snow | <img src="https://img.shields.io/badge/-e0e6f5-e0e6f5?style=flat-square" alt="#e0e6f5" height="18"> `#e0e6f5` | <img src="https://img.shields.io/badge/-556070-556070?style=flat-square" alt="#556070" height="18"> `#556070` |

**Getting it:** Every port comes in Rose Dawn too. It sits next to the dark one with **Dawn** in its name: `edx-rose.toml` → `edx-rose-dawn.toml`, `EDX-Rose.colorscheme` → `EDX-Rose-Dawn.colorscheme`, `EDXRose.cs` → `EDXRoseDawn.cs`. Install it the same way and pick **E_DX Rose Dawn**. Both can be installed at once. Where that differs:

| Port | Rose Dawn |
|---|---|
| VS Code | The same extension has both: pick **E_DX Rose Dawn** in Preferences: Color Theme. |
| Zed | The same file has both: pick **E_DX Rose Dawn** in the theme picker. |
| Obsidian | The same theme has both: it follows Obsidian's light or dark mode (Settings → Appearance → Base color scheme). |
| Spotify (Spicetify) | The same folder has both: `spicetify config color_scheme EDXRoseDawn && spicetify apply`. |
| Discord | `EDX-Rose-Dawn.theme.css`, with Discord set to its **Light** theme. |
| Firefox and Chrome | The `firefox-dawn` and `chromium-dawn` folders. The Firefox store listing is the dark theme for now. |
| GTK | `gtk-dawn.css`: copy it to `gtk.css` as above and use the light style. |
| Android | `colors_dawn.xml`, with names like `@color/edx_dawn_accent`. |
| Windows accent | The same `.reg` file works with Windows in light or dark mode. |

## Roles: which colour to use for what

Ports use these roles, so the palette reads the same way everywhere. Use them in your own designs too.

| Role | Colour | Hex |
|---|---|---|
| `background` | `night1` | <img src="https://img.shields.io/badge/-160c12-160c12?style=flat-square" alt="#160c12" height="18"> `#160c12` |
| `surface` | `night2` | <img src="https://img.shields.io/badge/-24131b-24131b?style=flat-square" alt="#24131b" height="18"> `#24131b` |
| `raised` | `night3` | <img src="https://img.shields.io/badge/-331a26-331a26?style=flat-square" alt="#331a26" height="18"> `#331a26` |
| `frame` | `night0` | <img src="https://img.shields.io/badge/-0f080c-0f080c?style=flat-square" alt="#0f080c" height="18"> `#0f080c` |
| `border` | `night4` | <img src="https://img.shields.io/badge/-4a2735-4a2735?style=flat-square" alt="#4a2735" height="18"> `#4a2735` |
| `text` | `petal2` | <img src="https://img.shields.io/badge/-f1dfe3-f1dfe3?style=flat-square" alt="#f1dfe3" height="18"> `#f1dfe3` |
| `textMuted` | `petal1` | <img src="https://img.shields.io/badge/-b9a0a7-b9a0a7?style=flat-square" alt="#b9a0a7" height="18"> `#b9a0a7` |
| `textFaint` | `petal0` | <img src="https://img.shields.io/badge/-9e8c99-9e8c99?style=flat-square" alt="#9e8c99" height="18"> `#9e8c99` |
| `textBright` | `petal3` | <img src="https://img.shields.io/badge/-fff4f6-fff4f6?style=flat-square" alt="#fff4f6" height="18"> `#fff4f6` |
| `accent` | `bloom1` | <img src="https://img.shields.io/badge/-e7a3ad-e7a3ad?style=flat-square" alt="#e7a3ad" height="18"> `#e7a3ad` |
| `accentStrong` | `bloom0` | <img src="https://img.shields.io/badge/-c46b78-c46b78?style=flat-square" alt="#c46b78" height="18"> `#c46b78` |
| `link` | `bloom2` | <img src="https://img.shields.io/badge/-f3c1c9-f3c1c9?style=flat-square" alt="#f3c1c9" height="18"> `#f3c1c9` |
| `error` | `red` | <img src="https://img.shields.io/badge/-ec7a98-ec7a98?style=flat-square" alt="#ec7a98" height="18"> `#ec7a98` |
| `danger` | `storm` | <img src="https://img.shields.io/badge/-c45478-c45478?style=flat-square" alt="#c45478" height="18"> `#c45478` |
| `warning` | `amber` | <img src="https://img.shields.io/badge/-f0a359-f0a359?style=flat-square" alt="#f0a359" height="18"> `#f0a359` |
| `success` | `green` | <img src="https://img.shields.io/badge/-8fd6a5-8fd6a5?style=flat-square" alt="#8fd6a5" height="18"> `#8fd6a5` |
| `info` | `blue` | <img src="https://img.shields.io/badge/-6694d9-6694d9?style=flat-square" alt="#6694d9" height="18"> `#6694d9` |
| `cursor` | `bloom1` | <img src="https://img.shields.io/badge/-e7a3ad-e7a3ad?style=flat-square" alt="#e7a3ad" height="18"> `#e7a3ad` |
| `selection` | `night3` | <img src="https://img.shields.io/badge/-331a26-331a26?style=flat-square" alt="#331a26" height="18"> `#331a26` |
| `selectionText` | `petal3` | <img src="https://img.shields.io/badge/-fff4f6-fff4f6?style=flat-square" alt="#fff4f6" height="18"> `#fff4f6` |

Every text role passes WCAG AA (4.5:1) on `background` and `surface`; `tests/validate.py` checks this on every change.

## Ports

Every file is in [`ports/`](ports). Download the repo as a [zip](https://github.com/Edx-X11/E_DX-Rose/archive/refs/heads/main.zip) or grab the single file you need.

### Terminals

| Port | Install |
|---|---|
| [Windows Terminal](ports/terminals/windows-terminal) | Settings → Open JSON file. Paste the contents of `edx-rose.json` into the `"schemes"` list, then set `"colorScheme": "E_DX Rose"` on a profile (or under `profiles.defaults`). |
| [Alacritty](ports/terminals/alacritty) | Save `edx-rose.toml` next to `alacritty.toml` and add `import = ["~/.config/alacritty/edx-rose.toml"]` (or `[general] import = [...]` on 0.14+). |
| [Kitty](ports/terminals/kitty) | Copy `edx-rose.conf` to `~/.config/kitty/themes/` and run `kitten themes --reload-in=all "E_DX Rose"`, or add `include themes/edx-rose.conf` to `kitty.conf`. |
| [WezTerm](ports/terminals/wezterm) | Copy `edx-rose.toml` to `~/.config/wezterm/colors/` and set `config.color_scheme = "E_DX Rose"`. |
| [Konsole (KDE)](ports/terminals/konsole) | Copy `EDX-Rose.colorscheme` to `~/.local/share/konsole/`, then Settings → Edit Current Profile → Appearance → E_DX Rose. |
| [GNOME Terminal / Ptyxis](ports/terminals/gnome-terminal) | Run `bash install.sh`. It makes a new profile called E_DX Rose and changes nothing else. |
| [foot](ports/terminals/foot) | Add `include=~/.config/foot/edx-rose.ini` to `foot.ini`. |
| [iTerm2](ports/terminals/iterm2) | Settings → Profiles → Colors → Color Presets → Import, pick `EDX-Rose.itermcolors`, then choose it. |
| [Xresources (xterm, urxvt, st)](ports/terminals/xresources) | Add `#include "edx-rose.Xresources"` to `~/.Xresources` and run `xrdb -merge ~/.Xresources`. |
| [Termux](ports/terminals/termux) | Copy `colors.properties` to `~/.termux/` and run `termux-reload-settings`. |
| [tmux](ports/terminals/tmux) | Add `source-file ~/.config/tmux/edx-rose.tmux.conf` to `tmux.conf` (status bar, panes, messages). |

### Desktops

| Port | Install |
|---|---|
| [KDE Plasma](ports/desktop/kde-plasma) | Copy `EDXRose.colors` to `~/.local/share/color-schemes/`, then System Settings → Colors & Themes → Colors → E_DX Rose. Or run `plasma-apply-colorscheme EDXRose`. |
| [GTK 4 / libadwaita (GNOME apps)](ports/desktop/gtk) | Copy `gtk-4.0/gtk.css` to `~/.config/gtk-4.0/gtk.css` and use the dark style (Rose Dawn: `gtk-dawn.css`, light style). Back up any `gtk.css` you already have first. |
| [GTK 3](ports/desktop/gtk) | Copy `gtk-3.0/gtk.css` to `~/.config/gtk-3.0/gtk.css`. Works best with the adw-gtk3-dark theme (Rose Dawn: `gtk-dawn.css` with adw-gtk3). |
| [Windows 10 / 11 accent](ports/desktop/windows) | Double-click `EDX-Rose-accent.reg`, then sign out and back in. Works with Windows in dark or light mode (Settings → Personalisation → Colours). |

### Editors and dev tools

| Port | Install |
|---|---|
| [VS Code (and VSCodium, Cursor)](ports/editors/vscode) | Copy the folder to `~/.vscode/extensions/edx-rose`, restart, then Preferences: Color Theme → E_DX Rose. `npx @vscode/vsce package` makes a .vsix. |
| [JetBrains IDEs](ports/editors/jetbrains) | Settings → Editor → Color Scheme → ⚙ → Import Scheme → `EDX_Rose.icls`. Pair it with the Darcula UI (Rose Dawn: `EDX_Rose_Dawn.icls` with the Light UI). |
| [Vim / Neovim](ports/editors/vim) | Copy `colors/edx-rose.vim` to `~/.vim/colors/` (Neovim: `~/.config/nvim/colors/`), then `set termguicolors` and `colorscheme edx-rose`. |
| [Sublime Text](ports/editors/sublime-text) | Copy `EDX Rose.sublime-color-scheme` to your Packages/User folder and pick it in UI: Select Color Scheme. |
| [Helix](ports/editors/helix) | Copy `edx_rose.toml` to `~/.config/helix/themes/` and set `theme = "edx_rose"`. |
| [Zed](ports/editors/zed) | Copy `edx-rose.json` to `~/.config/zed/themes/` and choose E_DX Rose in the theme picker. |
| [Emacs](ports/editors/emacs) | Put `edx-rose-theme.el` on `custom-theme-load-path` and run `(load-theme 'edx-rose t)`. |
| [Notepad++](ports/editors/notepad%2B%2B) | Copy `EDX Rose.xml` to `%AppData%\Notepad++\themes\`, restart, then Settings → Style Configurator → E_DX Rose. |
| [bat](ports/tools/bat) | Copy `EDX Rose.tmTheme` to `$(bat --config-dir)/themes/`, run `bat cache --build`, then `--theme="EDX Rose"`. |
| [delta (git diffs)](ports/tools/delta) | Include `edx-rose.gitconfig` from `~/.gitconfig` and set `[delta] features = edx-rose`. Needs the bat theme above. |
| [btop](ports/tools/btop) | Copy `edx-rose.theme` to `~/.config/btop/themes/` and pick it in the options menu. |
| [fzf](ports/tools/fzf) | Add `source /path/to/edx-rose.sh` to your shell start-up file. |
| [Starship prompt](ports/tools/starship) | Merge `edx-rose.toml` into `~/.config/starship.toml`. |
| [fastfetch](ports/tools/fastfetch) | Run `fastfetch -c /path/to/edx-rose.jsonc`, or copy it to `~/.config/fastfetch/config.jsonc`. |

### Design and web

| Port | Install |
|---|---|
| [CSS variables](ports/web/css) | `<link rel="stylesheet" href="edx-rose.css">`, then `color: var(--edx-text); background: var(--edx-background);`. |
| [Sass / SCSS](ports/web/scss) | `@use "edx-rose" as edx;` then `edx.$edx-accent`. A `$edx-rose` map is there for loops. |
| [Less](ports/web/less) | `@import "edx-rose.less";` then `@edx-accent`. |
| [Tailwind CSS v4](ports/web/tailwind) | `@import "tailwindcss"; @import "./edx-rose.theme.css";` then classes like `bg-edx-night1 text-edx-text border-edx-border`. |
| [Tailwind CSS v3](ports/web/tailwind) | `presets: [require("./edx-rose.preset.js")]` in `tailwind.config.js`; same class names. |
| [JSON (any app or script)](ports/web/json) | `edx-rose.json` has every colour as hex and RGB, with names, groups, roles and the ANSI 16. |
| [Design tokens (Figma, Penpot)](ports/design/tokens) | `edx-rose.tokens.json` uses the W3C design-token format: import it with Tokens Studio for Figma, Penpot or Style Dictionary. |
| [Adobe (Photoshop, Illustrator, InDesign) and Affinity](ports/design/adobe) | Swatches panel → Import Swatches → `EDX-Rose.ase`. Affinity: Swatches → Import Palette. |
| [GIMP, Inkscape, Krita, Aseprite, Blender](ports/design/gimp) | Import `EDX-Rose.gpl` as a palette (Inkscape: copy to `~/.config/inkscape/palettes/`). |
| [Paint.NET](ports/design/paint.net) | Copy `EDX-Rose.txt` to `Documents\paint.net App Files\Palettes`. |
| [Sketch](ports/design/sketch) | Load `EDX-Rose.sketchpalette` with the Sketch Palettes plugin. |
| [Procreate / anything that takes hex](ports/design/hex) | `EDX-Rose.hex` is one hex per line. `swatches.svg` is the picture of the palette. |
| [Unity (and UdonSharp)](ports/engines/unity) | Drop `EDXRose.cs` into Assets for `EDXRose.Night1`, `EDXRose.Accent`… For UdonSharp, paste the fields from `EDXRose-UdonSharp.txt`. |
| [Godot 4](ports/engines/godot) | Add `edx_rose.gd` as an autoload called EDXRose, then `EDXRose.accent`. |
| [Android (XML)](ports/mobile/android) | Copy `colors.xml` to `res/values/`, then `@color/edx_accent`. |
| [Jetpack Compose](ports/mobile/compose) | Copy `EdxRose.kt` into your app and use `EdxRose.accent`. |
| [SwiftUI](ports/mobile/swiftui) | Copy `EDXRose.swift` into your app and use `EDXRose.accent`. |

### Apps

| Port | Install |
|---|---|
| [Discord (Vencord, BetterDiscord, Equicord)](ports/apps/discord) | Copy `EDX-Rose.theme.css` into your client mod's themes folder and turn it on. Covers the old, 2024 and 2025 (visual refresh) colour names, on the Dark, Darker and Midnight themes, with a rose-glow background. The Spotify player (Vencord/Equicord **SpotifyControls**, or BetterDiscord SpotifyControls) becomes an E_DX card with a rose progress bar. To use your own picture, set `--edx-bg` at the top of the file to `url("...") center / cover fixed`. |
| [Firefox](ports/apps/firefox) | Releases include `EDX-Rose-<version>-firefox.xpi`, signed by Mozilla when the repository has its add-ons key: open it in Firefox and click Add, and it stays installed. To try it without that: `about:debugging` → This Firefox → Load Temporary Add-on → `manifest.json`. |
| [Chrome, Edge, Brave, Vivaldi](ports/apps/chromium) | `chrome://extensions` → Developer mode → Load unpacked → pick the `chromium` folder. |
| [Spotify (Spicetify)](ports/apps/spicetify) | Copy the `EDXRose` folder to `spicetify config-dir`/Themes, then `spicetify config current_theme EDXRose color_scheme EDXRose && spicetify apply`. |
| [Obsidian](ports/apps/obsidian) | Copy the `EDX Rose` folder to `<vault>/.obsidian/themes/`, then Settings → Appearance → Themes → E_DX Rose. It follows Obsidian's mode: dark is E_DX Rose, light is Rose Dawn. |

## Using it in your own UI

**Downloads:** every port, a zip per group, the VS Code `.vsix` and the swatch files are on the [Releases page](https://github.com/Edx-X11/E_DX-Rose/releases/latest). **npm:** `npm install @edx-x11/edx-rose --registry=https://npm.pkg.github.com` gives you the CSS, SCSS, Less, Tailwind, JSON and design tokens (`@edx-x11/edx-rose/css`, `/scss`, `/tailwind`...).

The quickest way is the CSS file:

```css
@import url("https://edx-x11.github.io/E_DX-Rose/edx-rose.css");

body   { background: var(--edx-background); color: var(--edx-text); }
.card  { background: var(--edx-surface); border: 1px solid var(--edx-border); }
.muted { color: var(--edx-text-muted); }
a, .accent { color: var(--edx-accent); }
button { background: var(--edx-accent-strong); color: var(--edx-text-bright); }
```

A few rules keep things looking like E_DX Rose:

- Backgrounds step up from `night0` (frame) to `night1` (page) to `night2` (cards) to `night3` (hover, selection). Use `night4` only for borders.
- Body text is `petal2`; secondary text `petal1`; hints `petal0`. Keep `petal3` for headings and text on pink buttons.
- `bloom1` is the accent: links, focus rings, the active tab. `bloom0` fills buttons. `bloom2` is for hover and highlights.
- Use the weather colours only for meaning: `red` errors, `amber` warnings, `green` success, `blue`/`sky` information, `cyan` and `lilac` for code and charts.

For anything else, `ports/web/json/edx-rose.json` has every colour with its RGB value, and `palette.json` is the source of truth.

## Making changes

All ports are generated. Change `palette.json` (or a generator in `build/ports/`), then:

```sh
node build/build.js        # remake ports/, README.md and site/
python3 tests/validate.py  # parse every port, check contrast, load the Vim scheme in Vim
```

CI runs both and fails if `ports/` is out of date. Ideas for new ports are welcome: add a generator in `build/ports/`, a line in `build/catalog.js`, and open a pull request.

## Credits

- **[E_DX](https://github.com/Edx-X11)** (Edx-X11): creator of E_DX Rose, its colours and the apps it came from.
- Built with [Claude](https://claude.ai) (Anthropic).

## Licence

[MIT](LICENSE) © E_DX (Edx-X11). Inspired by [Nord](https://www.nordtheme.com/) and [Nordic](https://github.com/EliverLara/Nordic); no files from either are used.
