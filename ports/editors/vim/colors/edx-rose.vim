" E_DX Rose 1.0.6
" https://github.com/Edx-X11/E_DX-Rose (MIT). Made by build/build.js from palette.json.
" Works in Vim 8+ and Neovim (needs termguicolors / a true-colour terminal).

hi clear
if exists("syntax_on")
  syntax reset
endif
set background=dark
let g:colors_name = "edx-rose"

if has("nvim")
  hi NormalFloat guifg=#f1dfe3 guibg=#24131b gui=NONE cterm=NONE
  hi FloatBorder guifg=#4a2735 guibg=#24131b gui=NONE cterm=NONE
  hi WinSeparator guifg=#4a2735 guibg=#160c12 gui=NONE cterm=NONE
  hi CurSearch guifg=#160c12 guibg=#e7a3ad gui=NONE cterm=NONE
  hi Whitespace guifg=#331a26 guibg=NONE gui=NONE cterm=NONE
  hi DiagnosticError guifg=#ec7a98 guibg=NONE gui=NONE cterm=NONE
  hi DiagnosticWarn guifg=#f0a359 guibg=NONE gui=NONE cterm=NONE
  hi DiagnosticInfo guifg=#6694d9 guibg=NONE gui=NONE cterm=NONE
  hi DiagnosticHint guifg=#78c2c0 guibg=NONE gui=NONE cterm=NONE
  hi DiagnosticOk guifg=#8fd6a5 guibg=NONE gui=NONE cterm=NONE
  hi GitSignsAdd guifg=#8fd6a5 guibg=NONE gui=NONE cterm=NONE
  hi GitSignsChange guifg=#f0a359 guibg=NONE gui=NONE cterm=NONE
  hi GitSignsDelete guifg=#ec7a98 guibg=NONE gui=NONE cterm=NONE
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

hi Normal guifg=#f1dfe3 guibg=#160c12 gui=NONE cterm=NONE
hi Cursor guifg=#160c12 guibg=#e7a3ad gui=NONE cterm=NONE
hi CursorLine guifg=NONE guibg=#24131b gui=NONE cterm=NONE
hi CursorLineNr guifg=#e7a3ad guibg=NONE gui=bold cterm=bold
hi LineNr guifg=#9e8c99 guibg=NONE gui=NONE cterm=NONE
hi ColorColumn guifg=NONE guibg=#24131b gui=NONE cterm=NONE
hi SignColumn guifg=#9e8c99 guibg=#160c12 gui=NONE cterm=NONE
hi VertSplit guifg=#4a2735 guibg=#160c12 gui=NONE cterm=NONE
hi StatusLine guifg=#f1dfe3 guibg=#0f080c gui=NONE cterm=NONE
hi StatusLineNC guifg=#9e8c99 guibg=#0f080c gui=NONE cterm=NONE
hi TabLine guifg=#b9a0a7 guibg=#0f080c gui=NONE cterm=NONE
hi TabLineSel guifg=#fff4f6 guibg=#160c12 gui=bold cterm=bold
hi TabLineFill guifg=NONE guibg=#0f080c gui=NONE cterm=NONE
hi Visual guifg=NONE guibg=#76404a gui=NONE cterm=NONE
hi Search guifg=#160c12 guibg=#f0a359 gui=NONE cterm=NONE
hi IncSearch guifg=#160c12 guibg=#e7a3ad gui=NONE cterm=NONE
hi Pmenu guifg=#f1dfe3 guibg=#24131b gui=NONE cterm=NONE
hi PmenuSel guifg=#fff4f6 guibg=#331a26 gui=bold cterm=bold
hi PmenuSbar guifg=NONE guibg=#24131b gui=NONE cterm=NONE
hi PmenuThumb guifg=NONE guibg=#4a2735 gui=NONE cterm=NONE
hi MatchParen guifg=#f3c1c9 guibg=#331a26 gui=bold cterm=bold
hi NonText guifg=#331a26 guibg=NONE gui=NONE cterm=NONE
hi Folded guifg=#b9a0a7 guibg=#24131b gui=NONE cterm=NONE
hi FoldColumn guifg=#9e8c99 guibg=#160c12 gui=NONE cterm=NONE
hi Title guifg=#e7a3ad guibg=NONE gui=bold cterm=bold
hi Directory guifg=#8cb0e8 guibg=NONE gui=NONE cterm=NONE
hi ErrorMsg guifg=#ec7a98 guibg=NONE gui=NONE cterm=NONE
hi WarningMsg guifg=#f0a359 guibg=NONE gui=NONE cterm=NONE
hi MoreMsg guifg=#8fd6a5 guibg=NONE gui=NONE cterm=NONE
hi Question guifg=#8fd6a5 guibg=NONE gui=NONE cterm=NONE
hi ModeMsg guifg=#b9a0a7 guibg=NONE gui=NONE cterm=NONE
hi DiffAdd guifg=NONE guibg=#2e342f gui=NONE cterm=NONE
hi DiffDelete guifg=NONE guibg=#41222d gui=NONE cterm=NONE
hi DiffChange guifg=NONE guibg=#37231d gui=NONE cterm=NONE
hi DiffText guifg=NONE guibg=#62412b gui=NONE cterm=NONE
hi SpellBad guifg=#ec7a98 guibg=NONE gui=undercurl cterm=NONE
hi SpellCap guifg=#f0a359 guibg=NONE gui=undercurl cterm=NONE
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
hi Error guifg=#ec7a98 guibg=NONE gui=NONE cterm=NONE
hi Todo guifg=#160c12 guibg=#f0a359 gui=bold cterm=bold

if has("nvim")
  let g:terminal_color_0 = "#24131b"
  let g:terminal_color_1 = "#ec7a98"
  let g:terminal_color_2 = "#8fd6a5"
  let g:terminal_color_3 = "#f0a359"
  let g:terminal_color_4 = "#6694d9"
  let g:terminal_color_5 = "#e7a3ad"
  let g:terminal_color_6 = "#78c2c0"
  let g:terminal_color_7 = "#f1dfe3"
  let g:terminal_color_8 = "#8a7682"
  let g:terminal_color_9 = "#f59ab2"
  let g:terminal_color_10 = "#a9e4bb"
  let g:terminal_color_11 = "#f5c07f"
  let g:terminal_color_12 = "#8cb0e8"
  let g:terminal_color_13 = "#f3c1c9"
  let g:terminal_color_14 = "#9ad9d6"
  let g:terminal_color_15 = "#fff4f6"
else
  let g:terminal_ansi_colors = ["#24131b", "#ec7a98", "#8fd6a5", "#f0a359", "#6694d9", "#e7a3ad", "#78c2c0", "#f1dfe3", "#8a7682", "#f59ab2", "#a9e4bb", "#f5c07f", "#8cb0e8", "#f3c1c9", "#9ad9d6", "#fff4f6"]
endif
