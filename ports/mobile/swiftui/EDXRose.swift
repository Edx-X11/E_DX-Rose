// E_DX Rose 1.0.6
// https://github.com/Edx-X11/E_DX-Rose (MIT). Made by build/build.js from palette.json.
import SwiftUI

public enum EDXRose {
    /// Deep Night: Outer frame, title bars, terminal and editor gutters
    public static let night0 = Color(red: 0.0588, green: 0.0314, blue: 0.0471)
    /// Night: Main background
    public static let night1 = Color(red: 0.0863, green: 0.0471, blue: 0.0706)
    /// Panel: Panels, cards, sidebars, inactive tabs
    public static let night2 = Color(red: 0.1412, green: 0.0745, blue: 0.1059)
    /// Raised: Buttons, hover, selection, active line
    public static let night3 = Color(red: 0.2000, green: 0.1020, blue: 0.1490)
    /// Border: Borders, dividers, scrollbars, inactive controls
    public static let night4 = Color(red: 0.2902, green: 0.1529, blue: 0.2078)
    /// Fog: Comments, placeholders, disabled text
    public static let petal0 = Color(red: 0.6196, green: 0.5490, blue: 0.6000)
    /// Dim: Secondary text, captions, line numbers
    public static let petal1 = Color(red: 0.7255, green: 0.6275, blue: 0.6549)
    /// Ink: Main text
    public static let petal2 = Color(red: 0.9451, green: 0.8745, blue: 0.8902)
    /// Bright: Selected and emphasised text
    public static let petal3 = Color(red: 1.0000, green: 0.9569, blue: 0.9647)
    /// Deep Rose: Primary buttons, active toggles, focus fill
    public static let bloom0 = Color(red: 0.7686, green: 0.4196, blue: 0.4706)
    /// Rose: Headings, accent bars, cursor, keywords
    public static let bloom1 = Color(red: 0.9059, green: 0.6392, blue: 0.6784)
    /// Blush: Links, highlights
    public static let bloom2 = Color(red: 0.9529, green: 0.7569, blue: 0.7882)
    /// Storm: Danger buttons and fills (crashes, delete)
    public static let storm = Color(red: 0.7686, green: 0.3294, blue: 0.4706)
    /// Thunder: Errors, deletions
    public static let red = Color(red: 0.9255, green: 0.4784, blue: 0.5961)
    /// Sunset: Warnings, numbers, modified
    public static let amber = Color(red: 0.9412, green: 0.6392, blue: 0.3490)
    /// Clear: Success, strings, additions
    public static let green = Color(red: 0.5608, green: 0.8392, blue: 0.6471)
    /// Mist: Types, info
    public static let cyan = Color(red: 0.4706, green: 0.7608, blue: 0.7529)
    /// Rain: Functions, information
    public static let blue = Color(red: 0.4000, green: 0.5804, blue: 0.8510)
    /// Sky: Bright blue, properties
    public static let sky = Color(red: 0.5490, green: 0.6902, blue: 0.9098)
    /// Lilac: Constants, panel messages
    public static let lilac = Color(red: 0.7255, green: 0.6275, blue: 0.9412)
    /// Dusk: Night-time accent, decorators
    public static let dusk = Color(red: 0.5490, green: 0.4196, blue: 0.7804)
    /// Snow: Cool white, operators
    public static let snow = Color(red: 0.8784, green: 0.9020, blue: 0.9608)

    public static let background = night1
    public static let surface = night2
    public static let raised = night3
    public static let frame = night0
    public static let border = night4
    public static let text = petal2
    public static let textMuted = petal1
    public static let textFaint = petal0
    public static let textBright = petal3
    public static let accent = bloom1
    public static let accentStrong = bloom0
    public static let link = bloom2
    public static let error = red
    public static let danger = storm
    public static let warning = amber
    public static let success = green
    public static let info = blue
    public static let cursor = bloom1
    public static let selection = night3
    public static let selectionText = petal3
}
