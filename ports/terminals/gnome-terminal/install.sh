#!/bin/sh
# E_DX Rose 1.0.6: adds an "E_DX Rose" profile to GNOME Terminal
# https://github.com/Edx-X11/E_DX-Rose (MIT). Made by build/build.js from palette.json.
set -e
ID=$(uuidgen 2>/dev/null || cat /proc/sys/kernel/random/uuid)
BASE=/org/gnome/terminal/legacy/profiles:
LIST=$(dconf read $BASE/list | tr -d "[]' ")
if [ -n "$LIST" ]; then NEW="[$(echo "$LIST" | sed "s/,/', '/g; s/^/'/; s/$/'/"), '$ID']"; else NEW="['$ID']"; fi
dconf write $BASE/list "$NEW"
P=$BASE/:$ID
dconf write $P/visible-name "'E_DX Rose'"
dconf write $P/use-theme-colors false
dconf write $P/background-color "'#160c12'"
dconf write $P/foreground-color "'#f1dfe3'"
dconf write $P/cursor-colors-set true
dconf write $P/cursor-background-color "'#e7a3ad'"
dconf write $P/cursor-foreground-color "'#160c12'"
dconf write $P/highlight-colors-set true
dconf write $P/highlight-background-color "'#4a2735'"
dconf write $P/highlight-foreground-color "'#fff4f6'"
dconf write $P/palette "['#24131b', '#ec7a98', '#8fd6a5', '#f0a359', '#6694d9', '#e7a3ad', '#78c2c0', '#f1dfe3', '#8a7682', '#f59ab2', '#a9e4bb', '#f5c07f', '#8cb0e8', '#f3c1c9', '#9ad9d6', '#fff4f6']"
echo "Added the E_DX Rose profile. Pick it in GNOME Terminal's preferences."
