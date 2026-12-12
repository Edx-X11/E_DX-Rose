'use strict';
// Rose Dawn, the light variant: its colours next to the dark ones, and how to get each port in it.
// README.md, the website and the wiki all use this, so they say the same thing.
const L = require('./lib');

const DAWN = L.VARIANTS.find(function (v) { return v.id === 'dawn'; });

// Where a port's Rose Dawn version is, when it isn't simply the same file name with -dawn on the end
const WHERE = [
  ['VS Code', 'The same extension has both: pick **E_DX Rose Dawn** in Preferences: Color Theme.'],
  ['Zed', 'The same file has both: pick **E_DX Rose Dawn** in the theme picker.'],
  ['Obsidian', 'The same theme has both: it follows Obsidian\'s light or dark mode (Settings → Appearance → Base color scheme).'],
  ['Spotify (Spicetify)', 'The same folder has both: `spicetify config color_scheme EDXRoseDawn && spicetify apply`.'],
  ['Discord', '`EDX-Rose-Dawn.theme.css`, with Discord set to its **Light** theme.'],
  ['Firefox and Chrome', 'The `firefox-dawn` and `chromium-dawn` folders. The Firefox store listing is the dark theme for now.'],
  ['GTK', '`gtk-dawn.css`: copy it to `gtk.css` as above and use the light style.'],
  ['Android', '`colors_dawn.xml`, with names like `@color/edx_dawn_accent`.'],
  ['Windows accent', 'The same `.reg` file works with Windows in light or dark mode.']
];

module.exports = { DAWN: DAWN, WHERE: WHERE,
  RULE: 'Every port comes in Rose Dawn too. It sits next to the dark one with **Dawn** in its name: `edx-rose.toml` → `edx-rose-dawn.toml`, `EDX-Rose.colorscheme` → `EDX-Rose-Dawn.colorscheme`, `EDXRose.cs` → `EDXRoseDawn.cs`. Install it the same way and pick **E_DX Rose Dawn**. Both can be installed at once.' };
