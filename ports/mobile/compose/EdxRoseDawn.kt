// E_DX Rose Dawn 1.0.6
// https://github.com/Edx-X11/E_DX-Rose (MIT). Made by build/build.js from palette.json.
package dev.edx.rose

import androidx.compose.ui.graphics.Color

object EdxRoseDawn {
    /** Deep Night: Outer frame, title bars, terminal and editor gutters */
    val night0 = Color(0xFFEFE2E5)
    /** Night: Main background */
    val night1 = Color(0xFFFBF4F5)
    /** Panel: Panels, cards, sidebars, inactive tabs */
    val night2 = Color(0xFFF5E9EC)
    /** Raised: Buttons, hover, selection, active line */
    val night3 = Color(0xFFECD9DE)
    /** Border: Borders, dividers, scrollbars, inactive controls */
    val night4 = Color(0xFFDCC0C7)
    /** Fog: Comments, placeholders, disabled text */
    val petal0 = Color(0xFF725A68)
    /** Dim: Secondary text, captions, line numbers */
    val petal1 = Color(0xFF5C4452)
    /** Ink: Main text */
    val petal2 = Color(0xFF3A2430)
    /** Bright: Selected and emphasised text */
    val petal3 = Color(0xFF22121A)
    /** Deep Rose: Primary buttons, active toggles, focus fill */
    val bloom0 = Color(0xFF933F53)
    /** Rose: Headings, accent bars, cursor, keywords */
    val bloom1 = Color(0xFF9E475C)
    /** Blush: Links, highlights */
    val bloom2 = Color(0xFF8A3449)
    /** Storm: Danger buttons and fills (crashes, delete) */
    val storm = Color(0xFFB0365E)
    /** Thunder: Errors, deletions */
    val red = Color(0xFFAE3249)
    /** Sunset: Warnings, numbers, modified */
    val amber = Color(0xFF8D520D)
    /** Clear: Success, strings, additions */
    val green = Color(0xFF26704A)
    /** Mist: Types, info */
    val cyan = Color(0xFF24706E)
    /** Rain: Functions, information */
    val blue = Color(0xFF3461AD)
    /** Sky: Bright blue, properties */
    val sky = Color(0xFF2F5FAE)
    /** Lilac: Constants, panel messages */
    val lilac = Color(0xFF7350B8)
    /** Dusk: Night-time accent, decorators */
    val dusk = Color(0xFF6B47A6)
    /** Snow: Cool white, operators */
    val snow = Color(0xFF556070)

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
