#!/bin/sh
# E_DX Rose Dawn 1.0.6: adds an "E_DX Rose Dawn" profile to GNOME Terminal
# https://github.com/Edx-X11/E_DX-Rose (MIT). Made by build/build.js from palette.json.
set -e
ID=$(uuidgen 2>/dev/null || cat /proc/sys/kernel/random/uuid)
BASE=/org/gnome/terminal/legacy/profiles:
LIST=$(dconf read $BASE/list | tr -d "[]' ")
if [ -n "$LIST" ]; then NEW="[$(echo "$LIST" | sed "s/,/', '/g; s/^/'/; s/$/'/"), '$ID']"; else NEW="['$ID']"; fi
dconf write $BASE/list "$NEW"
P=$BASE/:$ID
dconf write $P/visible-name "'E_DX Rose Dawn'"
dconf write $P/use-theme-colors false
dconf write $P/background-color "'#fbf4f5'"
dconf write $P/foreground-color "'#3a2430'"
dconf write $P/cursor-colors-set true
dconf write $P/cursor-background-color "'#9e475c'"
dconf write $P/cursor-foreground-color "'#fbf4f5'"
dconf write $P/highlight-colors-set true
dconf write $P/highlight-background-color "'#dcc0c7'"
dconf write $P/highlight-foreground-color "'#22121a'"
dconf write $P/palette "['#3a2430', '#ae3249', '#26704a', '#8d520d', '#3461ad', '#9e475c', '#24706e', '#dcc0c7', '#5c4452', '#c8485f', '#358a59', '#ad6a1c', '#4a73bd', '#b8606f', '#2e807d', '#fbf4f5']"
echo "Added the E_DX Rose Dawn profile. Pick it in GNOME Terminal's preferences."
