" E_DX Rose Dawn 1.0.6
" https://github.com/Edx-X11/E_DX-Rose (MIT). Made by build/build.js from palette.json.
" Works in Vim 8+ and Neovim (needs termguicolors / a true-colour terminal).

hi clear
if exists("syntax_on")
  syntax reset
endif
set background=light
let g:colors_name = "edx-rose-dawn"

if has("nvim")
  hi NormalFloat guifg=#3a2430 guibg=#f5e9ec gui=NONE cterm=NONE
  hi FloatBorder guifg=#dcc0c7 guibg=#f5e9ec gui=NONE cterm=NONE
  hi WinSeparator guifg=#dcc0c7 guibg=#fbf4f5 gui=NONE cterm=NONE
  hi CurSearch guifg=#fbf4f5 guibg=#9e475c gui=NONE cterm=NONE
  hi Whitespace guifg=#ecd9de guibg=NONE gui=NONE cterm=NONE
  hi DiagnosticError guifg=#ae3249 guibg=NONE gui=NONE cterm=NONE
  hi DiagnosticWarn guifg=#8d520d guibg=NONE gui=NONE cterm=NONE
  hi DiagnosticInfo guifg=#3461ad guibg=NONE gui=NONE cterm=NONE
  hi DiagnosticHint guifg=#24706e guibg=NONE gui=NONE cterm=NONE
  hi DiagnosticOk guifg=#26704a guibg=NONE gui=NONE cterm=NONE
  hi GitSignsAdd guifg=#26704a guibg=NONE gui=NONE cterm=NONE
  hi GitSignsChange guifg=#8d520d guibg=NONE gui=NONE cterm=NONE
  hi GitSignsDelete guifg=#ae3249 guibg=NONE gui=NONE cterm=NONE
  hi @variable guifg=#f1dfe3 guibg=NONE gui=NONE cterm=NONE
  hi @variable.parameter guifg=#b9a0a7 guibg=NONE gui=NONE cterm=NONE
  hi @variable.member guifg=#f3c1c9 guibg=NONE gui=NONE cterm=NONE
  hi @property guifg=#f3c1c9 guibg=NONE gui=NONE cterm=NONE
  hi @function guifg=#8cb0e8 guibg=NONE gui=NONE cterm=NONE
  hi @function.call guifg=#8cb0e8 guibg=NONE gui=NONE cterm=NONE
  hi @function.method guifg=#8cb0e8 guibg=NONE gui=NONE cterm=NONE
  hi @type guifg=#78c2c0 guibg=NONE gui=NONE cterm=NONE
  hi @type.builtin guifg=#78c2c0 guibg=NONE gui=NONE cterm=NONE
  hi @keyword guifg=#e7a3ad guibg=NONE gui=NONE cterm=NONE
  hi @keyword.function guifg=#b9a0f0 guibg=NONE gui=NONE cterm=NONE
  hi @string guifg=#8fd6a5 guibg=NONE gui=NONE cterm=NONE
  hi @string.escape guifg=#e7a3ad guibg=NONE gui=NONE cterm=NONE
  hi @string.regexp guifg=#78c2c0 guibg=NONE gui=NONE cterm=NONE
  hi @number guifg=#f0a359 guibg=NONE gui=NONE cterm=NONE
  hi @boolean guifg=#f0a359 guibg=NONE gui=NONE cterm=NONE
  hi @constant guifg=#f0a359 guibg=NONE gui=NONE cterm=NONE
  hi @constant.builtin guifg=#f0a359 guibg=NONE gui=NONE cterm=NONE
  hi @tag guifg=#ec7a98 guibg=NONE gui=NONE cterm=NONE
  hi @tag.attribute guifg=#f0a359 guibg=NONE gui=NONE cterm=NONE
  hi @punctuation guifg=#b9a0a7 guibg=NONE gui=NONE cterm=NONE
  hi @operator guifg=#b9a0a7 guibg=NONE gui=NONE cterm=NONE
  hi @markup.heading guifg=#e7a3ad guibg=NONE gui=NONE cterm=NONE
  hi @markup.link guifg=#f3c1c9 guibg=NONE gui=NONE cterm=NONE
endif

hi Normal guifg=#3a2430 guibg=#fbf4f5 gui=NONE cterm=NONE
hi Cursor guifg=#fbf4f5 guibg=#9e475c gui=NONE cterm=NONE
hi CursorLine guifg=NONE guibg=#f5e9ec gui=NONE cterm=NONE
hi CursorLineNr guifg=#9e475c guibg=NONE gui=bold cterm=bold
hi LineNr guifg=#725a68 guibg=NONE gui=NONE cterm=NONE
hi ColorColumn guifg=NONE guibg=#f5e9ec gui=NONE cterm=NONE
hi SignColumn guifg=#725a68 guibg=#fbf4f5 gui=NONE cterm=NONE
hi VertSplit guifg=#dcc0c7 guibg=#fbf4f5 gui=NONE cterm=NONE
hi StatusLine guifg=#3a2430 guibg=#efe2e5 gui=NONE cterm=NONE
hi StatusLineNC guifg=#725a68 guibg=#efe2e5 gui=NONE cterm=NONE
hi TabLine guifg=#5c4452 guibg=#efe2e5 gui=NONE cterm=NONE
hi TabLineSel guifg=#22121a guibg=#fbf4f5 gui=bold cterm=bold
hi TabLineFill guifg=NONE guibg=#efe2e5 gui=NONE cterm=NONE
hi Visual guifg=NONE guibg=#c2909c gui=NONE cterm=NONE
hi Search guifg=#fbf4f5 guibg=#8d520d gui=NONE cterm=NONE
hi IncSearch guifg=#fbf4f5 guibg=#9e475c gui=NONE cterm=NONE
hi Pmenu guifg=#3a2430 guibg=#f5e9ec gui=NONE cterm=NONE
hi PmenuSel guifg=#22121a guibg=#ecd9de gui=bold cterm=bold
hi PmenuSbar guifg=NONE guibg=#f5e9ec gui=NONE cterm=NONE
hi PmenuThumb guifg=NONE guibg=#dcc0c7 gui=NONE cterm=NONE
hi MatchParen guifg=#8a3449 guibg=#ecd9de gui=bold cterm=bold
hi NonText guifg=#ecd9de guibg=NONE gui=NONE cterm=NONE
hi Folded guifg=#5c4452 guibg=#f5e9ec gui=NONE cterm=NONE
hi FoldColumn guifg=#725a68 guibg=#fbf4f5 gui=NONE cterm=NONE
hi Title guifg=#e7a3ad guibg=NONE gui=bold cterm=bold
hi Directory guifg=#2f5fae guibg=NONE gui=NONE cterm=NONE
hi ErrorMsg guifg=#ae3249 guibg=NONE gui=NONE cterm=NONE
hi WarningMsg guifg=#8d520d guibg=NONE gui=NONE cterm=NONE
hi MoreMsg guifg=#26704a guibg=NONE gui=NONE cterm=NONE
hi Question guifg=#26704a guibg=NONE gui=NONE cterm=NONE
hi ModeMsg guifg=#5c4452 guibg=NONE gui=NONE cterm=NONE
hi DiffAdd guifg=NONE guibg=#d0dad3 gui=NONE cterm=NONE
hi DiffDelete guifg=NONE guibg=#eccdd3 gui=NONE cterm=NONE
hi DiffChange guifg=NONE guibg=#ebdcd2 gui=NONE cterm=NONE
hi DiffText guifg=NONE guibg=#d5bba4 gui=NONE cterm=NONE
hi SpellBad guifg=#ae3249 guibg=NONE gui=undercurl cterm=NONE
hi SpellCap guifg=#8d520d guibg=NONE gui=undercurl cterm=NONE
hi Comment guifg=#9e8c99 guibg=NONE gui=italic cterm=italic
hi Constant guifg=#f0a359 guibg=NONE gui=NONE cterm=NONE
hi String guifg=#8fd6a5 guibg=NONE gui=NONE cterm=NONE
hi Character guifg=#8fd6a5 guibg=NONE gui=NONE cterm=NONE
hi Number guifg=#f0a359 guibg=NONE gui=NONE cterm=NONE
hi Boolean guifg=#f0a359 guibg=NONE gui=NONE cterm=NONE
hi Float guifg=#f0a359 guibg=NONE gui=NONE cterm=NONE
hi Identifier guifg=#f1dfe3 guibg=NONE gui=NONE cterm=NONE
hi Function guifg=#8cb0e8 guibg=NONE gui=NONE cterm=NONE
hi Statement guifg=#e7a3ad guibg=NONE gui=NONE cterm=NONE
hi Keyword guifg=#e7a3ad guibg=NONE gui=NONE cterm=NONE
hi Conditional guifg=#e7a3ad guibg=NONE gui=NONE cterm=NONE
hi Repeat guifg=#e7a3ad guibg=NONE gui=NONE cterm=NONE
hi Label guifg=#e7a3ad guibg=NONE gui=NONE cterm=NONE
hi Operator guifg=#b9a0a7 guibg=NONE gui=NONE cterm=NONE
hi Exception guifg=#e7a3ad guibg=NONE gui=NONE cterm=NONE
hi PreProc guifg=#b9a0f0 guibg=NONE gui=NONE cterm=NONE
hi Include guifg=#b9a0f0 guibg=NONE gui=NONE cterm=NONE
hi Define guifg=#b9a0f0 guibg=NONE gui=NONE cterm=NONE
hi Macro guifg=#b9a0f0 guibg=NONE gui=NONE cterm=NONE
hi Type guifg=#78c2c0 guibg=NONE gui=NONE cterm=NONE
hi StorageClass guifg=#b9a0f0 guibg=NONE gui=NONE cterm=NONE
hi Structure guifg=#78c2c0 guibg=NONE gui=NONE cterm=NONE
hi Typedef guifg=#78c2c0 guibg=NONE gui=NONE cterm=NONE
hi Special guifg=#e7a3ad guibg=NONE gui=NONE cterm=NONE
hi SpecialChar guifg=#e7a3ad guibg=NONE gui=NONE cterm=NONE
hi Tag guifg=#ec7a98 guibg=NONE gui=NONE cterm=NONE
hi Delimiter guifg=#b9a0a7 guibg=NONE gui=NONE cterm=NONE
hi Underlined guifg=#f3c1c9 guibg=NONE gui=underline cterm=underline
hi Error guifg=#ae3249 guibg=NONE gui=NONE cterm=NONE
hi Todo guifg=#fbf4f5 guibg=#8d520d gui=bold cterm=bold

if has("nvim")
  let g:terminal_color_0 = "#3a2430"
  let g:terminal_color_1 = "#ae3249"
  let g:terminal_color_2 = "#26704a"
  let g:terminal_color_3 = "#8d520d"
  let g:terminal_color_4 = "#3461ad"
  let g:terminal_color_5 = "#9e475c"
  let g:terminal_color_6 = "#24706e"
  let g:terminal_color_7 = "#dcc0c7"
  let g:terminal_color_8 = "#5c4452"
  let g:terminal_color_9 = "#c8485f"
  let g:terminal_color_10 = "#358a59"
  let g:terminal_color_11 = "#ad6a1c"
  let g:terminal_color_12 = "#4a73bd"
  let g:terminal_color_13 = "#b8606f"
  let g:terminal_color_14 = "#2e807d"
  let g:terminal_color_15 = "#fbf4f5"
else
  let g:terminal_ansi_colors = ["#3a2430", "#ae3249", "#26704a", "#8d520d", "#3461ad", "#9e475c", "#24706e", "#dcc0c7", "#5c4452", "#c8485f", "#358a59", "#ad6a1c", "#4a73bd", "#b8606f", "#2e807d", "#fbf4f5"]
endif
