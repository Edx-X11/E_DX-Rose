// E_DX Rose Dawn 1.0.6
// https://github.com/Edx-X11/E_DX-Rose (MIT). Made by build/build.js from palette.json.
import SwiftUI

public enum EDXRoseDawn {
    /// Deep Night: Outer frame, title bars, terminal and editor gutters
    public static let night0 = Color(red: 0.9373, green: 0.8863, blue: 0.8980)
    /// Night: Main background
    public static let night1 = Color(red: 0.9843, green: 0.9569, blue: 0.9608)
    /// Panel: Panels, cards, sidebars, inactive tabs
    public static let night2 = Color(red: 0.9608, green: 0.9137, blue: 0.9255)
    /// Raised: Buttons, hover, selection, active line
    public static let night3 = Color(red: 0.9255, green: 0.8510, blue: 0.8706)
    /// Border: Borders, dividers, scrollbars, inactive controls
    public static let night4 = Color(red: 0.8627, green: 0.7529, blue: 0.7804)
    /// Fog: Comments, placeholders, disabled text
    public static let petal0 = Color(red: 0.5412, green: 0.4431, blue: 0.5020)
    /// Dim: Secondary text, captions, line numbers
    public static let petal1 = Color(red: 0.4157, green: 0.3176, blue: 0.3765)
    /// Ink: Main text
    public static let petal2 = Color(red: 0.2275, green: 0.1412, blue: 0.1882)
    /// Bright: Selected and emphasised text
    public static let petal3 = Color(red: 0.1333, green: 0.0706, blue: 0.1020)
    /// Deep Rose: Primary buttons, active toggles, focus fill
    public static let bloom0 = Color(red: 0.5765, green: 0.2471, blue: 0.3255)
    /// Rose: Headings, accent bars, cursor, keywords
    public static let bloom1 = Color(red: 0.6353, green: 0.2902, blue: 0.3725)
    /// Blush: Links, highlights
    public static let bloom2 = Color(red: 0.5412, green: 0.2039, blue: 0.2863)
    /// Storm: Danger buttons and fills (crashes, delete)
    public static let storm = Color(red: 0.6902, green: 0.2118, blue: 0.3686)
    /// Thunder: Errors, deletions
    public static let red = Color(red: 0.7216, green: 0.2196, blue: 0.3098)
    /// Sunset: Warnings, numbers, modified
    public static let amber = Color(red: 0.6039, green: 0.3529, blue: 0.0588)
    /// Clear: Success, strings, additions
    public static let green = Color(red: 0.1569, green: 0.4549, blue: 0.2902)
    /// Mist: Types, info
    public static let cyan = Color(red: 0.1412, green: 0.4392, blue: 0.4314)
    /// Rain: Functions, information
    public static let blue = Color(red: 0.2039, green: 0.3804, blue: 0.6784)
    /// Sky: Bright blue, properties
    public static let sky = Color(red: 0.2157, green: 0.4039, blue: 0.7020)
    /// Lilac: Constants, panel messages
    public static let lilac = Color(red: 0.4510, green: 0.3137, blue: 0.7216)
    /// Dusk: Night-time accent, decorators
    public static let dusk = Color(red: 0.4196, green: 0.2784, blue: 0.6510)
    /// Snow: Cool white, operators
    public static let snow = Color(red: 0.3333, green: 0.3765, blue: 0.4392)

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
