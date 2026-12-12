#!/usr/bin/env python3
"""Checks every file in ports/: it parses in its own format, every colour in it is a real hex
colour, the palette's text colours are readable, and the binary .ase reads back to palette.json.
Run: python3 tests/validate.py   (exit code 1 on any problem)"""
import configparser, json, os, plistlib, re, shutil, struct, subprocess, sys, tomllib
import xml.etree.ElementTree as ET

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORTS = os.path.join(ROOT, 'ports')
problems, checked = [], 0

def bad(f, msg): problems.append(f'{os.path.relpath(f, ROOT)}: {msg}')

palette = json.load(open(os.path.join(ROOT, 'palette.json'), encoding='utf-8'))
colors = {c['id']: c['hex'] for g in palette['groups'] for c in g['colors']}
HEX = re.compile(r'^#[0-9a-f]{6}$')
for k, v in colors.items():
    if not HEX.match(v): bad('palette.json', f'{k} is not #rrggbb lower case: {v}')
if len(set(colors.values())) != len(colors): bad('palette.json', 'two colours have the same hex')
for r, t in palette['roles'].items():
    if t not in colors: bad('palette.json', f'role {r} points at unknown colour {t}')
for k, v in palette['ansi'].items():
    if not HEX.match(v): bad('palette.json', f'ansi {k} is not a hex colour')

def lum(h):
    v = [int(h[i:i+2], 16) / 255 for i in (1, 3, 5)]
    v = [x / 12.92 if x <= 0.03928 else ((x + 0.055) / 1.055) ** 2.4 for x in v]
    return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]
def contrast(a, b):
    x, y = lum(a), lum(b)
    return (max(x, y) + 0.05) / (min(x, y) + 0.05)

# The dark palette and each variant (Rose Dawn) get the same readability checks
VARIANTS = {v['id']: v for v in palette.get('variants', [])}
for vid, v in [(None, None)] + list(VARIANTS.items()):
    where = 'palette.json' + (f' ({vid})' if vid else '')
    cols = dict(colors, **(v['colors'] if v else {}))
    ansi = v['ansi'] if v else palette['ansi']
    if v:
        if set(v['colors']) != set(colors): bad(where, 'must give every colour id a shade')
        if len(set(v['colors'].values())) != len(v['colors']): bad(where, 'two colours have the same hex')
        for k, h in list(v['colors'].items()) + list(v['ansi'].items()):
            if not HEX.match(h): bad(where, f'{k} is not #rrggbb lower case: {h}')
    R = {r: cols[t] for r, t in palette['roles'].items()}
    # Text must be readable (WCAG AA 4.5:1) on every background it is used on
    for text in ('text', 'textMuted', 'textBright', 'accent', 'link', 'error', 'warning', 'success', 'info'):
        # websites often put their page on the frame colour, so text is checked there too
        for bg in ('background', 'surface', 'frame'):
            ratio = contrast(R[text], R[bg])
            if ratio < 4.5: bad(where, f'{text} on {bg} is {ratio:.2f}:1, needs 4.5')
    if contrast(R['textFaint'], R['background']) < 3: bad(where, 'textFaint on background is under 3:1')
    # on a light background the dark ANSI colour is black, not white
    for k in ('red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'black' if v and v.get('light') else 'white'):
        if contrast(ansi[k], R['background']) < 4.5: bad(where, f'ansi {k} is hard to read on the background')
    if v and v.get('light') and contrast('#ffffff', cols['bloom0']) < 4.5: bad(where, 'white text on bloom0 buttons is under 4.5:1')

def read_ase(data):
    assert data[:4] == b'ASEF', 'no ASEF signature'
    major, minor, n = struct.unpack('>HHI', data[4:12])
    assert (major, minor) == (1, 0), 'version is not 1.0'
    pos, out = 12, []
    for _ in range(n):
        t, ln = struct.unpack('>HI', data[pos:pos+6]); pos += 6
        body = data[pos:pos+ln]; pos += ln
        if t == 1:
            nl = struct.unpack('>H', body[:2])[0]
            name = body[2:2+nl*2].decode('utf-16-be').rstrip('\0')
            model = body[2+nl*2:6+nl*2]
            assert model == b'RGB ', 'colour is not RGB'
            r, g, b = struct.unpack('>fff', body[6+nl*2:18+nl*2])
            out.append((name, '#%02x%02x%02x' % tuple(round(x * 255) for x in (r, g, b))))
    assert pos == len(data), 'trailing bytes'
    return out

for dp, _, fs in os.walk(PORTS):
    for n in fs:
        f = os.path.join(dp, n); checked += 1
        ext = os.path.splitext(n)[1].lower()
        try:
            if ext == '.ase':
                got = read_ase(open(f, 'rb').read())
                want = [VARIANTS['dawn']['colors'][k] for k in colors] if '-Dawn' in n else list(colors.values())
                if [h for _, h in got] != want: bad(f, 'colours do not match palette.json')
                continue
            text = open(f, encoding='utf-8', newline='').read()
            if ext in ('.json', '.sublime-color-scheme', '.sketchpalette'): json.loads(text)
            elif ext == '.jsonc': json.loads('\n'.join(l for l in text.splitlines() if not l.lstrip().startswith('//')))
            elif ext == '.toml': tomllib.loads(text)
            elif ext in ('.xml', '.icls', '.colorscheme') and text.lstrip().startswith('<'): ET.fromstring(text.encode())
            elif ext in ('.tmtheme', '.itermcolors'): plistlib.loads(text.encode())
            elif ext in ('.colors', '.ini') or (ext == '.colorscheme'): 
                cp = configparser.ConfigParser(interpolation=None, strict=True); cp.optionxform = str; cp.read_string(text)
            elif ext == '.svg': ET.fromstring(text.encode())
            elif ext == '.reg':
                if not text.startswith('Windows Registry Editor Version 5.00\r\n'): bad(f, 'bad .reg header')
                for m in re.finditer(r'"AccentPalette"=hex:([0-9a-f,]+)', text):
                    if len(m.group(1).split(',')) != 32: bad(f, 'AccentPalette must be 32 bytes')
            if ext == '.sh':
                r = subprocess.run(['bash', '-n', f], capture_output=True, text=True)
                if r.returncode: bad(f, 'bash syntax error: ' + r.stderr.strip())
            if ext == '.gpl':
                lines = text.splitlines()
                if lines[0] != 'GIMP Palette': bad(f, 'missing GIMP Palette header')
                rows = [l for l in lines[1:] if re.match(r'^\s*\d+\s+\d+\s+\d+', l)]
                if len(rows) != len(colors): bad(f, 'wrong number of colours')
            for h in re.findall(r'#[0-9A-Fa-f]{3,8}\b', text):
                if len(h) not in (7, 9): bad(f, f'odd colour {h}')
        except Exception as e:
            bad(f, f'does not parse: {e}')

# Vim: load each colour scheme in a real Vim and make sure it reports no errors
for scheme in ('edx-rose', 'edx-rose-dawn'):
  vimfile = os.path.join(PORTS, f'editors/vim/colors/{scheme}.vim')
  if shutil.which('vim') and os.path.exists(vimfile):
    out = os.path.join(ROOT, '.vim-check.txt')
    subprocess.run(['vim', '-Nu', 'NONE', '-es', '-c', 'set termguicolors', '-c', f'redir! > {out}', '-c', f'silent! source {vimfile}',
                    '-c', 'echo "ERRMSG:" . v:errmsg', '-c', 'echo "NAME:" . g:colors_name', '-c', 'redir END', '-c', 'qa!'], capture_output=True, text=True, timeout=30)
    said = open(out, encoding='utf-8', errors='replace').read() if os.path.exists(out) else ''
    if os.path.exists(out): os.remove(out)
    if 'ERRMSG:\n' not in said + '\n' or f'NAME:{scheme}\n' not in said + '\n': bad(vimfile, 'Vim reported a problem: ' + said.strip()[:300])
  else:
    print(f'(vim not installed or {scheme}.vim missing: skipped the Vim load test)')

if problems:
    print('\n'.join(problems)); print(f'\n{len(problems)} problem(s) in {checked} files.'); sys.exit(1)
print(f'All {checked} port files are valid; palette contrast checks pass.')
