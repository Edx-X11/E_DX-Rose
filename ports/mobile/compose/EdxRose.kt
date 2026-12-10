// E_DX Rose 1.0.0
// https://github.com/Edx-X11/E_DX-Rose (MIT). Made by build/build.js from palette.json.
package dev.edx.rose

import androidx.compose.ui.graphics.Color

object EdxRose {
    /** Deep Night: Outer frame, title bars, terminal and editor gutters */
    val night0 = Color(0xFF0F080C)
    /** Night: Main background */
    val night1 = Color(0xFF160C12)
    /** Panel: Panels, cards, sidebars, inactive tabs */
    val night2 = Color(0xFF24131B)
    /** Raised: Buttons, hover, selection, active line */
    val night3 = Color(0xFF331A26)
    /** Border: Borders, dividers, scrollbars, inactive controls */
    val night4 = Color(0xFF4A2735)
    /** Fog: Comments, placeholders, disabled text */
    val petal0 = Color(0xFF9E8C99)
    /** Dim: Secondary text, captions, line numbers */
    val petal1 = Color(0xFFB9A0A7)
    /** Ink: Main text */
    val petal2 = Color(0xFFF1DFE3)
    /** Bright: Selected and emphasised text */
    val petal3 = Color(0xFFFFF4F6)
    /** Deep Rose: Primary buttons, active toggles, focus fill */
    val bloom0 = Color(0xFFC46B78)
    /** Rose: Headings, accent bars, cursor, keywords */
    val bloom1 = Color(0xFFE7A3AD)
    /** Blush: Links, highlights */
    val bloom2 = Color(0xFFF3C1C9)
    /** Storm: Danger buttons and fills (crashes, delete) */
    val storm = Color(0xFFC45478)
    /** Thunder: Errors, deletions */
    val red = Color(0xFFEC7A98)
    /** Sunset: Warnings, numbers, modified */
    val amber = Color(0xFFF0A359)
    /** Clear: Success, strings, additions */
    val green = Color(0xFF8FD6A5)
    /** Mist: Types, info */
    val cyan = Color(0xFF78C2C0)
    /** Rain: Functions, information */
    val blue = Color(0xFF6694D9)
    /** Sky: Bright blue, properties */
    val sky = Color(0xFF8CB0E8)
    /** Lilac: Constants, panel messages */
    val lilac = Color(0xFFB9A0F0)
    /** Dusk: Night-time accent, decorators */
    val dusk = Color(0xFF8C6BC7)
    /** Snow: Cool white, operators */
    val snow = Color(0xFFE0E6F5)

    val background = night1
    val surface = night2
    val raised = night3
    val frame = night0
    val border = night4
    val text = petal2
    val textMuted = petal1
    val textFaint = petal0
    val textBright = petal3
    val accent = bloom1
    val accentStrong = bloom0
    val link = bloom2
    val error = red
    val danger = storm
    val warning = amber
    val success = green
    val info = blue
    val cursor = bloom1
    val selection = night3
    val selectionText = petal3
}
