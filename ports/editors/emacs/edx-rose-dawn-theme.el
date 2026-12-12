;;; edx-rose-dawn-theme.el --- E_DX Rose Dawn colour theme -*- lexical-binding: t -*-
;; https://github.com/Edx-X11/E_DX-Rose (MIT). Made by build/build.js from palette.json.
;;; Commentary:
;; Put this file in a folder on `custom-theme-load-path` and run (load-theme 'edx-rose-dawn t).
;;; Code:

(deftheme edx-rose-dawn "The light version of E_DX Rose: soft blush backgrounds, deep plum text and rose accents, made for daytime.")

(custom-theme-set-faces
 'edx-rose-dawn
   `(default ((t :foreground "#3a2430" :background "#fbf4f5")))
   `(cursor ((t :background "#9e475c")))
   `(region ((t :background "#c2909c")))
   `(hl-line ((t :background "#f5e9ec")))
   `(fringe ((t :background "#fbf4f5")))
   `(line-number ((t :foreground "#725a68")))
   `(line-number-current-line ((t :foreground "#9e475c")))
   `(mode-line ((t :foreground "#3a2430" :background "#efe2e5")))
   `(mode-line-inactive ((t :foreground "#725a68" :background "#efe2e5")))
   `(minibuffer-prompt ((t :foreground "#9e475c")))
   `(link ((t :foreground "#f3c1c9" :underline t)))
   `(error ((t :foreground "#ae3249")))
   `(warning ((t :foreground "#8d520d")))
   `(success ((t :foreground "#26704a")))
   `(show-paren-match ((t :foreground "#8a3449" :background "#ecd9de")))
   `(isearch ((t :foreground "#fbf4f5" :background "#9e475c")))
   `(lazy-highlight ((t :foreground "#fbf4f5" :background "#8d520d")))
   `(font-lock-comment-face ((t :foreground "#9e8c99" :slant italic)))
   `(font-lock-keyword-face ((t :foreground "#e7a3ad")))
   `(font-lock-string-face ((t :foreground "#8fd6a5")))
   `(font-lock-constant-face ((t :foreground "#f0a359")))
   `(font-lock-number-face ((t :foreground "#f0a359")))
   `(font-lock-function-name-face ((t :foreground "#8cb0e8")))
   `(font-lock-type-face ((t :foreground "#78c2c0")))
   `(font-lock-variable-name-face ((t :foreground "#f1dfe3")))
   `(font-lock-builtin-face ((t :foreground "#b9a0f0")))
   `(font-lock-preprocessor-face ((t :foreground "#b9a0f0")))
   `(font-lock-property-name-face ((t :foreground "#f3c1c9")))
   `(font-lock-operator-face ((t :foreground "#b9a0a7")))
   `(font-lock-escape-face ((t :foreground "#e7a3ad")))
   `(font-lock-warning-face ((t :foreground "#8d520d"))))

;;;###autoload
(when load-file-name
  (add-to-list 'custom-theme-load-path (file-name-directory load-file-name)))

(provide-theme 'edx-rose-dawn)
;;; edx-rose-dawn-theme.el ends here
