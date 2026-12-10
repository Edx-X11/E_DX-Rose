;;; edx-rose-theme.el --- E_DX Rose colour theme -*- lexical-binding: t -*-
;; https://github.com/Edx-X11/E_DX-Rose (MIT). Made by build/build.js from palette.json.
;;; Commentary:
;; Put this file in a folder on `custom-theme-load-path` and run (load-theme 'edx-rose t).
;;; Code:

(deftheme edx-rose "A warm, dark rose palette: deep rose-black backgrounds, soft blush text and weather-coloured signals. Made for the EDX Live Weather apps and E_DX SCREEN TERMINAL PLUS.")

(custom-theme-set-faces
 'edx-rose
   `(default ((t :foreground "#f1dfe3" :background "#160c12")))
   `(cursor ((t :background "#e7a3ad")))
   `(region ((t :background "#76404a")))
   `(hl-line ((t :background "#24131b")))
   `(fringe ((t :background "#160c12")))
   `(line-number ((t :foreground "#9e8c99")))
   `(line-number-current-line ((t :foreground "#e7a3ad")))
   `(mode-line ((t :foreground "#f1dfe3" :background "#0f080c")))
   `(mode-line-inactive ((t :foreground "#9e8c99" :background "#0f080c")))
   `(minibuffer-prompt ((t :foreground "#e7a3ad")))
   `(link ((t :foreground "#f3c1c9" :underline t)))
   `(error ((t :foreground "#ec7a98")))
   `(warning ((t :foreground "#f0a359")))
   `(success ((t :foreground "#8fd6a5")))
   `(show-paren-match ((t :foreground "#f3c1c9" :background "#331a26")))
   `(isearch ((t :foreground "#160c12" :background "#e7a3ad")))
   `(lazy-highlight ((t :foreground "#160c12" :background "#f0a359")))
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
   `(font-lock-warning-face ((t :foreground "#f0a359"))))

;;;###autoload
(when load-file-name
  (add-to-list 'custom-theme-load-path (file-name-directory load-file-name)))

(provide-theme 'edx-rose)
;;; edx-rose-theme.el ends here
