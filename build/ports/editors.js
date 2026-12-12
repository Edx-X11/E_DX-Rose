'use strict';
// Editors and dev tools: VS Code, JetBrains, Vim/Neovim, Sublime Text, Helix, Zed, Emacs,
// Notepad++, bat/delta (tmTheme), Windows PowerShell / PSReadLine.
const L = require('../lib');
const { P, c, ansi, header, mix, alpha, noHash } = L;

// The syntax scheme every editor port shares, so code looks the same everywhere.
const S = {
  comment: c.textFaint, keyword: c.bloom1, storage: c.lilac, string: c.green, number: c.amber, constant: c.amber,
  func: c.sky, type: c.cyan, variable: c.text, parameter: c.petal1, property: c.bloom2, operator: c.petal1,
  punctuation: c.textMuted, tag: c.red, attribute: c.amber, regex: c.cyan, escape: c.bloom1, invalid: c.danger,
  heading: c.bloom1, link: c.link, added: c.green, removed: c.red, changed: c.amber
};

function vscode() {
  const colors = {
    'editor.background': c.background, 'editor.foreground': c.text, 'editorCursor.foreground': c.cursor,
    'editor.selectionBackground': alpha(c.accentStrong, 0.45), 'editor.inactiveSelectionBackground': alpha(c.accentStrong, 0.25),
    'editor.selectionHighlightBackground': alpha(c.bloom1, 0.18), 'editor.wordHighlightBackground': alpha(c.bloom1, 0.15),
    'editor.findMatchBackground': alpha(c.amber, 0.45), 'editor.findMatchHighlightBackground': alpha(c.amber, 0.2),
    'editor.lineHighlightBackground': c.surface, 'editorLineNumber.foreground': c.textFaint, 'editorLineNumber.activeForeground': c.accent,
    'editorIndentGuide.background1': c.raised, 'editorIndentGuide.activeBackground1': c.border, 'editorWhitespace.foreground': c.raised,
    'editorBracketMatch.background': alpha(c.bloom1, 0.2), 'editorBracketMatch.border': c.bloom1,
    'editorBracketHighlight.foreground1': c.bloom1, 'editorBracketHighlight.foreground2': c.sky, 'editorBracketHighlight.foreground3': c.amber,
    'editorBracketHighlight.foreground4': c.cyan, 'editorBracketHighlight.foreground5': c.lilac, 'editorBracketHighlight.foreground6': c.green,
    'editorError.foreground': c.error, 'editorWarning.foreground': c.warning, 'editorInfo.foreground': c.info,
    'editorGutter.addedBackground': c.success, 'editorGutter.modifiedBackground': c.warning, 'editorGutter.deletedBackground': c.error,
    'editorWidget.background': c.surface, 'editorWidget.border': c.border, 'editorSuggestWidget.selectedBackground': c.raised,
    'editorHoverWidget.background': c.surface, 'editorHoverWidget.border': c.border,
    'editorGroupHeader.tabsBackground': c.frame, 'tab.activeBackground': c.background, 'tab.inactiveBackground': c.frame,
    'tab.activeForeground': c.textBright, 'tab.inactiveForeground': c.textMuted, 'tab.activeBorderTop': c.accent, 'tab.border': c.frame,
    'activityBar.background': c.frame, 'activityBar.foreground': c.accent, 'activityBar.inactiveForeground': c.textFaint,
    'activityBarBadge.background': c.accentStrong, 'activityBarBadge.foreground': c.textBright,
    'sideBar.background': c.surface, 'sideBar.foreground': c.text, 'sideBarSectionHeader.background': c.frame, 'sideBarTitle.foreground': c.textMuted,
    'list.activeSelectionBackground': c.raised, 'list.activeSelectionForeground': c.textBright, 'list.hoverBackground': alpha(c.raised, 0.6),
    'list.inactiveSelectionBackground': alpha(c.raised, 0.7), 'list.highlightForeground': c.accent, 'list.focusOutline': c.accent,
    'titleBar.activeBackground': c.frame, 'titleBar.activeForeground': c.text, 'titleBar.inactiveBackground': c.frame, 'titleBar.inactiveForeground': c.textFaint,
    'statusBar.background': c.frame, 'statusBar.foreground': c.textMuted, 'statusBar.debuggingBackground': c.warning, 'statusBar.debuggingForeground': c.background,
    'statusBarItem.remoteBackground': c.accentStrong, 'statusBarItem.remoteForeground': c.textBright,
    'panel.background': c.background, 'panel.border': c.border, 'panelTitle.activeBorder': c.accent, 'panelTitle.activeForeground': c.textBright,
    'terminal.background': c.background, 'terminal.foreground': c.text, 'terminalCursor.foreground': c.cursor,
    'input.background': c.background, 'input.border': c.border, 'input.foreground': c.text, 'input.placeholderForeground': c.textFaint,
    'inputOption.activeBorder': c.accent, 'focusBorder': c.accent, 'foreground': c.text, 'descriptionForeground': c.textMuted, 'errorForeground': c.error,
    'button.background': c.accentStrong, 'button.foreground': c.textBright, 'button.hoverBackground': c.bloom0,
    'button.secondaryBackground': c.raised, 'button.secondaryForeground': c.text,
    'badge.background': c.accentStrong, 'badge.foreground': c.textBright, 'progressBar.background': c.accent,
    'scrollbarSlider.background': alpha(c.border, 0.6), 'scrollbarSlider.hoverBackground': c.border, 'scrollbarSlider.activeBackground': c.bloom0,
    'dropdown.background': c.surface, 'dropdown.border': c.border, 'quickInput.background': c.surface,
    'textLink.foreground': c.link, 'textLink.activeForeground': c.bloom2, 'textBlockQuote.background': c.surface, 'textCodeBlock.background': c.surface,
    'gitDecoration.addedResourceForeground': c.success, 'gitDecoration.modifiedResourceForeground': c.warning,
    'gitDecoration.deletedResourceForeground': c.error, 'gitDecoration.untrackedResourceForeground': c.cyan, 'gitDecoration.ignoredResourceForeground': c.textFaint,
    'diffEditor.insertedTextBackground': alpha(c.green, 0.15), 'diffEditor.removedTextBackground': alpha(c.red, 0.15),
    'notifications.background': c.surface, 'notifications.border': c.border, 'widget.shadow': '#00000080'
  };
  L.ANSI_ORDER.forEach(function (k) { colors['terminal.ansi' + k[0].toUpperCase() + k.slice(1)] = ansi[k]; });
  const tok = function (scope, fg, style) { const s = { foreground: fg }; if (style) s.fontStyle = style; return { scope: scope, settings: s }; };
  const tokenColors = [
    tok(['comment', 'punctuation.definition.comment'], S.comment, 'italic'),
    tok(['keyword', 'keyword.control', 'storage.modifier'], S.keyword),
    tok(['storage.type', 'keyword.declaration'], S.storage),
    tok(['keyword.operator'], S.operator),
    tok(['string', 'string.quoted', 'string.template'], S.string),
    tok(['constant.character.escape', 'constant.other.placeholder'], S.escape),
    tok(['string.regexp'], S.regex),
    tok(['constant.numeric'], S.number),
    tok(['constant.language', 'constant.other', 'support.constant', 'variable.other.constant'], S.constant),
    tok(['entity.name.function', 'support.function', 'meta.function-call'], S.func),
    tok(['entity.name.type', 'entity.name.class', 'support.type', 'support.class', 'entity.other.inherited-class'], S.type),
    tok(['variable', 'variable.other'], S.variable),
    tok(['variable.parameter'], S.parameter, 'italic'),
    tok(['variable.language'], S.keyword, 'italic'),
    tok(['variable.other.property', 'variable.other.object.property', 'support.type.property-name', 'meta.object-literal.key'], S.property),
    tok(['punctuation', 'meta.brace'], S.punctuation),
    tok(['entity.name.tag'], S.tag),
    tok(['entity.other.attribute-name'], S.attribute, 'italic'),
    tok(['invalid', 'invalid.illegal'], S.invalid),
    tok(['markup.heading', 'entity.name.section'], S.heading, 'bold'),
    tok(['markup.bold'], c.bloom2, 'bold'), tok(['markup.italic'], c.petal2, 'italic'),
    tok(['markup.underline.link', 'string.other.link'], S.link),
    tok(['markup.inline.raw', 'markup.fenced_code'], c.cyan),
    tok(['markup.inserted'], S.added), tok(['markup.deleted'], S.removed), tok(['markup.changed'], S.changed)
  ];
  const semantic = { 'function': S.func, method: S.func, 'class': S.type, 'interface': S.type, type: S.type, 'enum': S.type, enumMember: S.constant,
    parameter: S.parameter, property: S.property, variable: S.variable, 'variable.readonly': S.constant, namespace: c.petal2, macro: S.keyword };
  const theme = { $schema: 'vscode://schemas/color-theme', name: P.name, type: L.state.light ? 'light' : 'dark', semanticHighlighting: true, colors: colors, semanticTokenColors: semantic, tokenColors: tokenColors };
  const pkg = { name: 'edx-rose', displayName: P.name, description: P.description, version: P.version, publisher: 'Edx-X11', license: 'MIT',
    repository: { type: 'git', url: P.homepage }, engines: { vscode: '^1.70.0' }, categories: ['Themes'], keywords: ['theme', 'dark', 'light', 'rose', 'pink', 'edx'],
    contributes: { themes: [{ label: P.name, uiTheme: L.state.light ? 'vs' : 'vs-dark', path: './themes/edx-rose-color-theme.json' }] } };
  return { 'editors/vscode/package.json': JSON.stringify(pkg, null, 2) + '\n',
    'editors/vscode/themes/edx-rose-color-theme.json': JSON.stringify(theme, null, 2) + '\n',
    'editors/vscode/README.md': '# ' + P.name + ' for VS Code\n\nInstall from this folder: copy it to `~/.vscode/extensions/edx-rose` (or `%USERPROFILE%\\.vscode\\extensions\\edx-rose` on Windows), restart VS Code, then choose **Preferences: Color Theme → ' + P.name + '**.\n\nTo make a `.vsix`: `npx @vscode/vsce package` in this folder. VSCodium, Cursor and other VS Code forks use the same files.\n' };
}

function jetbrains() {
  const opt = function (name, fg, bg, style) {
    let v = '      <option name="' + name + '">\n        <value>\n';
    if (fg) v += '          <option name="FOREGROUND" value="' + noHash(fg) + '" />\n';
    if (bg) v += '          <option name="BACKGROUND" value="' + noHash(bg) + '" />\n';
    if (style) v += '          <option name="FONT_TYPE" value="' + style + '" />\n';
    return v + '        </value>\n      </option>\n';
  };
  const col = function (n, hex) { return '    <option name="' + n + '" value="' + noHash(hex) + '" />\n'; };
  let x = '<?xml version="1.0" encoding="UTF-8"?>\n<!-- ' + P.name + ' ' + P.version + ' (' + P.homepage + ', MIT) -->\n<scheme name="' + P.name + '" version="142" parent_scheme="' + (L.state.light ? 'Default' : 'Darcula') + '">\n  <colors>\n' +
    col('CARET_COLOR', c.cursor) + col('CARET_ROW_COLOR', c.surface) + col('SELECTION_BACKGROUND', mix(c.accentStrong, c.background, 0.35)) +
    col('SELECTION_FOREGROUND', c.textBright) + col('LINE_NUMBERS_COLOR', c.textFaint) + col('LINE_NUMBER_ON_CARET_ROW_COLOR', c.accent) +
    col('GUTTER_BACKGROUND', c.background) + col('INDENT_GUIDE', c.raised) + col('SELECTED_INDENT_GUIDE', c.border) + col('RIGHT_MARGIN_COLOR', c.raised) +
    col('WHITESPACES', c.raised) + col('TEARLINE_COLOR', c.border) + col('ADDED_LINES_COLOR', c.success) + col('MODIFIED_LINES_COLOR', c.warning) +
    col('DELETED_LINES_COLOR', c.error) + col('DOCUMENTATION_COLOR', c.surface) + col('CONSOLE_BACKGROUND_KEY', c.background) +
    '  </colors>\n  <attributes>\n' +
    opt('TEXT', c.text, c.background) +
    opt('DEFAULT_LINE_COMMENT', S.comment, null, 2) + opt('DEFAULT_BLOCK_COMMENT', S.comment, null, 2) + opt('DEFAULT_DOC_COMMENT', S.comment, null, 2) +
    opt('DEFAULT_KEYWORD', S.keyword) + opt('DEFAULT_STRING', S.string) + opt('DEFAULT_VALID_STRING_ESCAPE', S.escape) + opt('DEFAULT_NUMBER', S.number) +
    opt('DEFAULT_CONSTANT', S.constant) + opt('DEFAULT_FUNCTION_DECLARATION', S.func) + opt('DEFAULT_FUNCTION_CALL', S.func) +
    opt('DEFAULT_CLASS_NAME', S.type) + opt('DEFAULT_INTERFACE_NAME', S.type) + opt('DEFAULT_PARAMETER', S.parameter) +
    opt('DEFAULT_LOCAL_VARIABLE', S.variable) + opt('DEFAULT_INSTANCE_FIELD', S.property) + opt('DEFAULT_STATIC_FIELD', S.property, null, 2) +
    opt('DEFAULT_OPERATION_SIGN', S.operator) + opt('DEFAULT_BRACES', S.punctuation) + opt('DEFAULT_BRACKETS', S.punctuation) +
    opt('DEFAULT_PARENTHS', S.punctuation) + opt('DEFAULT_COMMA', S.punctuation) + opt('DEFAULT_SEMICOLON', S.punctuation) + opt('DEFAULT_DOT', S.punctuation) +
    opt('DEFAULT_METADATA', S.attribute) + opt('DEFAULT_TAG', S.tag) + opt('DEFAULT_ATTRIBUTE', S.attribute) + opt('DEFAULT_ENTITY', S.constant) +
    opt('BAD_CHARACTER', null, null) + opt('ERRORS_ATTRIBUTES', c.error) + opt('WARNING_ATTRIBUTES', null, mix(c.warning, c.background, 0.8)) +
    opt('SEARCH_RESULT_ATTRIBUTES', null, mix(c.amber, c.background, 0.6)) + opt('IDENTIFIER_UNDER_CARET_ATTRIBUTES', null, c.raised) +
    opt('MATCHED_BRACE_ATTRIBUTES', c.bloom2, c.raised, 1) + opt('HYPERLINK_ATTRIBUTES', S.link) +
    '  </attributes>\n</scheme>\n';
  return { 'editors/jetbrains/EDX_Rose.icls': x };
}

function vim() {
  // [group, fg, bg, attr, cterm fg index]
  const hi = [
    ['Normal', c.text, c.background], ['NormalFloat', c.text, c.surface], ['FloatBorder', c.border, c.surface],
    ['Cursor', c.background, c.cursor], ['CursorLine', null, c.surface], ['CursorLineNr', c.accent, null, 'bold'], ['LineNr', c.textFaint],
    ['ColorColumn', null, c.surface], ['SignColumn', c.textFaint, c.background], ['VertSplit', c.border, c.background], ['WinSeparator', c.border, c.background],
    ['StatusLine', c.text, c.frame], ['StatusLineNC', c.textFaint, c.frame], ['TabLine', c.textMuted, c.frame], ['TabLineSel', c.textBright, c.background, 'bold'], ['TabLineFill', null, c.frame],
    ['Visual', null, mix(c.accentStrong, c.background, 0.45)], ['Search', c.background, c.amber], ['IncSearch', c.background, c.bloom1], ['CurSearch', c.background, c.bloom1],
    ['Pmenu', c.text, c.surface], ['PmenuSel', c.textBright, c.raised, 'bold'], ['PmenuSbar', null, c.surface], ['PmenuThumb', null, c.border],
    ['MatchParen', c.bloom2, c.raised, 'bold'], ['NonText', c.raised], ['Whitespace', c.raised], ['Folded', c.textMuted, c.surface], ['FoldColumn', c.textFaint, c.background],
    ['Title', S.heading, null, 'bold'], ['Directory', c.sky], ['ErrorMsg', c.error], ['WarningMsg', c.warning], ['MoreMsg', c.green], ['Question', c.green], ['ModeMsg', c.textMuted],
    ['DiffAdd', null, mix(c.green, c.background, 0.8)], ['DiffDelete', null, mix(c.red, c.background, 0.8)], ['DiffChange', null, mix(c.amber, c.background, 0.85)], ['DiffText', null, mix(c.amber, c.background, 0.65)],
    ['SpellBad', c.error, null, 'undercurl'], ['SpellCap', c.warning, null, 'undercurl'],
    ['Comment', S.comment, null, 'italic'], ['Constant', S.constant], ['String', S.string], ['Character', S.string], ['Number', S.number], ['Boolean', S.constant], ['Float', S.number],
    ['Identifier', S.variable], ['Function', S.func], ['Statement', S.keyword], ['Keyword', S.keyword], ['Conditional', S.keyword], ['Repeat', S.keyword], ['Label', S.keyword],
    ['Operator', S.operator], ['Exception', S.keyword], ['PreProc', S.storage], ['Include', S.storage], ['Define', S.storage], ['Macro', S.storage],
    ['Type', S.type], ['StorageClass', S.storage], ['Structure', S.type], ['Typedef', S.type], ['Special', S.escape], ['SpecialChar', S.escape], ['Tag', S.tag],
    ['Delimiter', S.punctuation], ['Underlined', S.link, null, 'underline'], ['Error', c.error], ['Todo', c.background, c.amber, 'bold'],
    ['DiagnosticError', c.error], ['DiagnosticWarn', c.warning], ['DiagnosticInfo', c.info], ['DiagnosticHint', c.cyan], ['DiagnosticOk', c.success],
    ['GitSignsAdd', c.success], ['GitSignsChange', c.warning], ['GitSignsDelete', c.error],
    ['@variable', S.variable], ['@variable.parameter', S.parameter], ['@variable.member', S.property], ['@property', S.property], ['@function', S.func], ['@function.call', S.func],
    ['@function.method', S.func], ['@type', S.type], ['@type.builtin', S.type], ['@keyword', S.keyword], ['@keyword.function', S.storage], ['@string', S.string],
    ['@string.escape', S.escape], ['@string.regexp', S.regex], ['@number', S.number], ['@boolean', S.constant], ['@constant', S.constant], ['@constant.builtin', S.constant],
    ['@tag', S.tag], ['@tag.attribute', S.attribute], ['@punctuation', S.punctuation], ['@operator', S.operator], ['@markup.heading', S.heading], ['@markup.link', S.link]
  ];
  const line = function (h) {
    let s = 'hi ' + h[0].replace(/^@/, '@');
    s += ' guifg=' + (h[1] || 'NONE') + ' guibg=' + (h[2] || 'NONE') + ' gui=' + (h[3] || 'NONE') + ' cterm=' + (h[3] && h[3] !== 'undercurl' ? h[3] : 'NONE');
    return s;
  };
  let v = header('"') + '" Works in Vim 8+ and Neovim (needs termguicolors / a true-colour terminal).\n\nhi clear\nif exists("syntax_on")\n  syntax reset\nendif\nset background=' + (L.state.light ? 'light' : 'dark') + '\nlet g:colors_name = "edx-rose"\n\n' +
    'if has("nvim")\n' + hi.filter(function (h) { return h[0][0] === '@' || /^(NormalFloat|FloatBorder|WinSeparator|CurSearch|Diagnostic|GitSigns|Whitespace)/.test(h[0]); }).map(function (h) { return '  ' + line(h); }).join('\n') + '\nendif\n\n' +
    hi.filter(function (h) { return !(h[0][0] === '@' || /^(NormalFloat|FloatBorder|WinSeparator|CurSearch|Diagnostic|GitSigns|Whitespace)/.test(h[0])); }).map(line).join('\n') + '\n\n';
  v += 'if has("nvim")\n' + L.ANSI_ORDER.map(function (k, i) { return '  let g:terminal_color_' + i + ' = "' + ansi[k] + '"'; }).join('\n') + '\nelse\n  let g:terminal_ansi_colors = [' + L.ANSI_ORDER.map(function (k) { return '"' + ansi[k] + '"'; }).join(', ') + ']\nendif\n';
  return { 'editors/vim/colors/edx-rose.vim': v };
}

function tmTheme() {
  const d = function (k, v) { return '\t\t\t\t<key>' + k + '</key>\n\t\t\t\t<string>' + v + '</string>\n'; };
  const rule = function (name, scope, fg, style) {
    return '\t\t<dict>\n\t\t\t<key>name</key>\n\t\t\t<string>' + name + '</string>\n\t\t\t<key>scope</key>\n\t\t\t<string>' + scope + '</string>\n\t\t\t<key>settings</key>\n\t\t\t<dict>\n' +
      d('foreground', fg) + (style ? d('fontStyle', style) : '') + '\t\t\t</dict>\n\t\t</dict>\n';
  };
  return '<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">\n<!-- ' + P.name + ' ' + P.version + ' (' + P.homepage + ', MIT) -->\n' +
    '<plist version="1.0">\n<dict>\n\t<key>name</key>\n\t<string>' + P.name + '</string>\n\t<key>settings</key>\n\t<array>\n\t\t<dict>\n\t\t\t<key>settings</key>\n\t\t\t<dict>\n' +
    d('background', c.background) + d('foreground', c.text) + d('caret', c.cursor) + d('selection', mix(c.accentStrong, c.background, 0.45)) + d('lineHighlight', c.surface) +
    d('invisibles', c.raised) + d('gutterForeground', c.textFaint) + d('findHighlight', c.amber) + '\t\t\t</dict>\n\t\t</dict>\n' +
    rule('Comment', 'comment', S.comment, 'italic') + rule('Keyword', 'keyword, storage.modifier', S.keyword) + rule('Storage', 'storage.type', S.storage) +
    rule('String', 'string', S.string) + rule('Escape', 'constant.character.escape', S.escape) + rule('Number', 'constant.numeric', S.number) +
    rule('Constant', 'constant.language, constant.other, support.constant', S.constant) + rule('Function', 'entity.name.function, support.function', S.func) +
    rule('Type', 'entity.name.type, entity.name.class, support.type, support.class', S.type) + rule('Parameter', 'variable.parameter', S.parameter, 'italic') +
    rule('Property', 'variable.other.property, support.type.property-name', S.property) + rule('Operator', 'keyword.operator', S.operator) +
    rule('Punctuation', 'punctuation', S.punctuation) + rule('Tag', 'entity.name.tag', S.tag) + rule('Attribute', 'entity.other.attribute-name', S.attribute) +
    rule('Heading', 'markup.heading', S.heading, 'bold') + rule('Inserted', 'markup.inserted', S.added) + rule('Deleted', 'markup.deleted', S.removed) +
    rule('Changed', 'markup.changed', S.changed) + rule('Invalid', 'invalid', S.invalid) +
    '\t</array>\n\t<key>uuid</key>\n\t<string>5e0a7d63-1c8f-4b52-9d2c-ed0c05e0a5e1</string>\n</dict>\n</plist>\n';
}

function sublime() {
  const v = {};
  L.allColors().forEach(function (x) { v[x.id] = x.hex; });
  const sch = { name: P.name, author: P.author, variables: v,
    globals: { background: 'var(night1)', foreground: c.text, caret: c.cursor, selection: alpha(c.accentStrong, 0.45), line_highlight: c.surface,
      gutter_foreground: c.textFaint, gutter_foreground_highlight: c.accent, invisibles: c.raised, guide: c.raised, active_guide: c.border,
      find_highlight: c.amber, brackets_foreground: c.bloom2, line_diff_added: c.success, line_diff_modified: c.warning, line_diff_deleted: c.error },
    rules: [
      { scope: 'comment', foreground: S.comment, font_style: 'italic' }, { scope: 'keyword, storage.modifier', foreground: S.keyword },
      { scope: 'storage.type', foreground: S.storage }, { scope: 'string', foreground: S.string }, { scope: 'constant.character.escape', foreground: S.escape },
      { scope: 'constant.numeric', foreground: S.number }, { scope: 'constant.language, constant.other, support.constant', foreground: S.constant },
      { scope: 'entity.name.function, support.function, variable.function', foreground: S.func },
      { scope: 'entity.name.type, entity.name.class, support.type, support.class', foreground: S.type },
      { scope: 'variable.parameter', foreground: S.parameter, font_style: 'italic' }, { scope: 'variable.other.member, support.type.property-name', foreground: S.property },
      { scope: 'keyword.operator', foreground: S.operator }, { scope: 'punctuation', foreground: S.punctuation }, { scope: 'entity.name.tag', foreground: S.tag },
      { scope: 'entity.other.attribute-name', foreground: S.attribute }, { scope: 'markup.heading', foreground: S.heading, font_style: 'bold' },
      { scope: 'markup.inserted', foreground: S.added }, { scope: 'markup.deleted', foreground: S.removed }, { scope: 'markup.changed', foreground: S.changed },
      { scope: 'invalid', foreground: S.invalid }
    ] };
  sch.globals.background = c.background;
  return { 'editors/sublime-text/EDX Rose.sublime-color-scheme': JSON.stringify(sch, null, 2) + '\n', 'editors/sublime-text/EDX Rose.tmTheme': tmTheme(), 'tools/bat/EDX Rose.tmTheme': tmTheme() };
}

function helix() {
  const q = function (s) { return '"' + s + '"'; };
  const lines = [
    ['ui.background', '{ bg = "night1" }'], ['ui.text', q('text')], ['ui.cursor', '{ fg = "night1", bg = "bloom1" }'], ['ui.cursor.primary', '{ fg = "night1", bg = "bloom1" }'],
    ['ui.cursor.match', '{ fg = "bloom2", bg = "night3" }'], ['ui.cursorline.primary', '{ bg = "night2" }'], ['ui.selection', '{ bg = "night3" }'],
    ['ui.linenr', q('faint')], ['ui.linenr.selected', q('bloom1')], ['ui.statusline', '{ fg = "text", bg = "night0" }'], ['ui.statusline.inactive', '{ fg = "faint", bg = "night0" }'],
    ['ui.popup', '{ bg = "night2" }'], ['ui.window', q('night4')], ['ui.help', '{ fg = "text", bg = "night2" }'], ['ui.menu', '{ fg = "text", bg = "night2" }'],
    ['ui.menu.selected', '{ fg = "petal3", bg = "night3" }'], ['ui.virtual.whitespace', q('night3')], ['ui.virtual.ruler', '{ bg = "night2" }'],
    ['comment', '{ fg = "faint", modifiers = ["italic"] }'], ['keyword', q('bloom1')], ['keyword.storage', q('lilac')], ['string', q('green')], ['constant', q('amber')],
    ['constant.numeric', q('amber')], ['constant.character.escape', q('bloom1')], ['function', q('sky')], ['type', q('cyan')], ['variable', q('text')],
    ['variable.parameter', '{ fg = "petal1", modifiers = ["italic"] }'], ['variable.other.member', q('bloom2')], ['operator', q('petal1')], ['punctuation', q('muted')],
    ['tag', q('red')], ['attribute', q('amber')], ['namespace', q('petal2')], ['markup.heading', '{ fg = "bloom1", modifiers = ["bold"] }'], ['markup.link.url', q('sky')],
    ['diff.plus', q('green')], ['diff.minus', q('red')], ['diff.delta', q('amber')],
    ['error', q('red')], ['warning', q('amber')], ['info', q('blue')], ['hint', q('cyan')], ['diagnostic.error', '{ underline = { color = "red", style = "curl" } }'],
    ['diagnostic.warning', '{ underline = { color = "amber", style = "curl" } }']
  ];
  const pal = {};
  L.allColors().forEach(function (x) { pal[x.id] = x.hex; });
  pal.text = c.text; pal.muted = c.textMuted; pal.faint = c.textFaint;
  return { 'editors/helix/edx_rose.toml': header('#') + lines.map(function (l) { return q(l[0]) + ' = ' + l[1]; }).join('\n') + '\n\n[palette]\n' +
    Object.keys(pal).map(function (k) { return k + ' = ' + q(pal[k]); }).join('\n') + '\n' };
}

function zed() {
  const style = { background: c.background, 'editor.background': c.background, 'editor.foreground': c.text, 'editor.gutter.background': c.background,
    'editor.active_line.background': c.surface, 'editor.line_number': c.textFaint, 'editor.active_line_number': c.accent,
    'surface.background': c.surface, 'elevated_surface.background': c.surface, 'panel.background': c.surface, 'title_bar.background': c.frame,
    'status_bar.background': c.frame, 'tab_bar.background': c.frame, 'tab.active_background': c.background, 'tab.inactive_background': c.frame,
    'toolbar.background': c.background, border: c.border, 'border.variant': c.raised, 'element.background': c.raised, 'element.hover': c.raised,
    'element.selected': alpha(c.accentStrong, 0.45), text: c.text, 'text.muted': c.textMuted, 'text.placeholder': c.textFaint, 'text.accent': c.accent,
    'icon.accent': c.accent, error: c.error, warning: c.warning, success: c.success, info: c.info, created: c.success, modified: c.warning, deleted: c.error,
    'terminal.background': c.background, 'terminal.foreground': c.text,
    players: [{ cursor: c.cursor, selection: alpha(c.accentStrong, 0.45), background: c.cursor }],
    syntax: { comment: { color: S.comment, font_style: 'italic' }, keyword: { color: S.keyword }, string: { color: S.string }, number: { color: S.number },
      constant: { color: S.constant }, boolean: { color: S.constant }, 'function': { color: S.func }, type: { color: S.type }, variable: { color: S.variable },
      property: { color: S.property }, operator: { color: S.operator }, punctuation: { color: S.punctuation }, tag: { color: S.tag }, attribute: { color: S.attribute },
      'string.escape': { color: S.escape }, 'string.regex': { color: S.regex }, title: { color: S.heading, font_weight: 700 }, link_uri: { color: S.link } } };
  L.ANSI_ORDER.forEach(function (k) { style['terminal.ansi.' + k.replace(/[A-Z]/g, function (m) { return '_' + m.toLowerCase(); })] = ansi[k]; });
  return { 'editors/zed/edx-rose.json': JSON.stringify({ $schema: 'https://zed.dev/schema/themes/v0.2.0.json', name: P.name, author: P.author,
    themes: [{ name: P.name, appearance: L.state.light ? 'light' : 'dark', style: style }] }, null, 2) + '\n' };
}

function emacs() {
  const f = function (face, spec) { return "   `(" + face + ' ((t ' + spec + ')))'; };
  const fg = function (h) { return ':foreground "' + h + '"'; };
  const faces = [
    f('default', fg(c.text) + ' :background "' + c.background + '"'), f('cursor', ':background "' + c.cursor + '"'), f('region', ':background "' + mix(c.accentStrong, c.background, 0.45) + '"'),
    f('hl-line', ':background "' + c.surface + '"'), f('fringe', ':background "' + c.background + '"'), f('line-number', fg(c.textFaint)), f('line-number-current-line', fg(c.accent)),
    f('mode-line', fg(c.text) + ' :background "' + c.frame + '"'), f('mode-line-inactive', fg(c.textFaint) + ' :background "' + c.frame + '"'),
    f('minibuffer-prompt', fg(c.accent)), f('link', fg(S.link) + ' :underline t'), f('error', fg(c.error)), f('warning', fg(c.warning)), f('success', fg(c.success)),
    f('show-paren-match', fg(c.bloom2) + ' :background "' + c.raised + '"'), f('isearch', fg(c.background) + ' :background "' + c.bloom1 + '"'), f('lazy-highlight', fg(c.background) + ' :background "' + c.amber + '"'),
    f('font-lock-comment-face', fg(S.comment) + ' :slant italic'), f('font-lock-keyword-face', fg(S.keyword)), f('font-lock-string-face', fg(S.string)),
    f('font-lock-constant-face', fg(S.constant)), f('font-lock-number-face', fg(S.number)), f('font-lock-function-name-face', fg(S.func)), f('font-lock-type-face', fg(S.type)),
    f('font-lock-variable-name-face', fg(S.variable)), f('font-lock-builtin-face', fg(S.storage)), f('font-lock-preprocessor-face', fg(S.storage)),
    f('font-lock-property-name-face', fg(S.property)), f('font-lock-operator-face', fg(S.operator)), f('font-lock-escape-face', fg(S.escape)), f('font-lock-warning-face', fg(c.warning))
  ];
  return { 'editors/emacs/edx-rose-theme.el': ';;; edx-rose-theme.el --- ' + P.name + ' colour theme -*- lexical-binding: t -*-\n;; ' + P.homepage + ' (MIT). Made by build/build.js from palette.json.\n' +
    ';;; Commentary:\n;; Put this file in a folder on `custom-theme-load-path` and run (load-theme \'edx-rose t).\n;;; Code:\n\n(deftheme edx-rose "' + P.description.replace(/"/g, '\\"') + '")\n\n' +
    "(custom-theme-set-faces\n 'edx-rose\n" + faces.join('\n') + ')\n\n;;;###autoload\n(when load-file-name\n  (add-to-list \'custom-theme-load-path (file-name-directory load-file-name)))\n\n(provide-theme \'edx-rose)\n;;; edx-rose-theme.el ends here\n' };
}

function notepadpp() {
  const s = function (name, id, fg, bg, fs) { return '            <WordsStyle name="' + name + '" styleID="' + id + '" fgColor="' + noHash(fg).toUpperCase() + '" bgColor="' + noHash(bg || c.background).toUpperCase() + '" fontStyle="' + (fs || 0) + '" />\n'; };
  const g = function (name, id, fg, bg) { return '        <WidgetStyle name="' + name + '" styleID="' + id + '" fgColor="' + noHash(fg).toUpperCase() + '" bgColor="' + noHash(bg).toUpperCase() + '" fontStyle="0" />\n'; };
  return { 'editors/notepad++/EDX Rose.xml': '<?xml version="1.0" encoding="UTF-8" ?>\n<!-- ' + P.name + ' ' + P.version + ' (' + P.homepage + ', MIT) -->\n<NotepadPlus>\n    <LexerStyles>\n' +
    '        <LexerType name="cpp" desc="C++" ext="">\n' + s('DEFAULT', 11, c.text) + s('INSTRUCTION WORD', 5, S.keyword) + s('TYPE WORD', 16, S.type) + s('NUMBER', 4, S.number) +
    s('STRING', 6, S.string) + s('CHARACTER', 7, S.string) + s('OPERATOR', 10, S.operator) + s('COMMENT', 1, S.comment, null, 2) + s('COMMENT LINE', 2, S.comment, null, 2) +
    s('COMMENT DOC', 3, S.comment, null, 2) + s('PREPROCESSOR', 9, S.storage) + '        </LexerType>\n' +
    '    </LexerStyles>\n    <GlobalStyles>\n' + g('Default Style', 32, c.text, c.background) + g('Global override', 0, c.text, c.background) +
    g('Current line background colour', 0, c.text, c.surface) + g('Selected text colour', 0, c.textBright, mix(c.accentStrong, c.background, 0.45)) +
    g('Caret colour', 2069, c.cursor, c.background) + g('Line number margin', 33, c.textFaint, c.background) + g('Fold margin', 0, c.textFaint, c.background) +
    g('Brace highlight style', 34, c.bloom2, c.raised) + g('Find Mark Style', 31, c.background, c.amber) + g('Indent guideline style', 37, c.raised, c.background) +
    g('Edge colour', 0, c.raised, c.background) + '    </GlobalStyles>\n</NotepadPlus>\n' };
}

function delta() {
  return { 'tools/delta/edx-rose.gitconfig': header('#') + '# Include it from ~/.gitconfig:  [include] path = /path/to/edx-rose.gitconfig\n' +
    '[delta "edx-rose"]\n    ' + (L.state.light ? 'light' : 'dark') + ' = true\n    syntax-theme = EDX Rose\n    file-style = "' + c.bloom1 + '" bold\n    hunk-header-style = file line-number syntax\n' +
    '    hunk-header-decoration-style = "' + c.border + '" box\n    line-numbers = true\n    line-numbers-minus-style = "' + c.red + '"\n    line-numbers-plus-style = "' + c.green + '"\n' +
    '    line-numbers-zero-style = "' + c.textFaint + '"\n    minus-style = syntax "' + mix(c.red, c.background, 0.8) + '"\n    minus-emph-style = syntax "' + mix(c.red, c.background, 0.6) + '"\n' +
    '    plus-style = syntax "' + mix(c.green, c.background, 0.82) + '"\n    plus-emph-style = syntax "' + mix(c.green, c.background, 0.62) + '"\n' };
}

module.exports = function () {
  return Object.assign({}, vscode(), jetbrains(), vim(), sublime(), helix(), zed(), emacs(), notepadpp(), delta());
};
module.exports.SYNTAX = S;
