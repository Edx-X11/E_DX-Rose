// E_DX Rose 1.0.0
// https://github.com/Edx-X11/E_DX-Rose (MIT). Made by build/build.js from palette.json.
// Drop into Assets/ (any folder). Use EDXRose.Night1, EDXRose.Accent, ... from C#.
// Works in normal Unity scripts and UdonSharp field values (Color is supported there).
using UnityEngine;

public static class EDXRose
{
    /// <summary>Deep Night: Outer frame, title bars, terminal and editor gutters</summary>
    public static readonly Color Night0 = new Color(0.0588f, 0.0314f, 0.0471f, 1f);
    /// <summary>Night: Main background</summary>
    public static readonly Color Night1 = new Color(0.0863f, 0.0471f, 0.0706f, 1f);
    /// <summary>Panel: Panels, cards, sidebars, inactive tabs</summary>
    public static readonly Color Night2 = new Color(0.1412f, 0.0745f, 0.1059f, 1f);
    /// <summary>Raised: Buttons, hover, selection, active line</summary>
    public static readonly Color Night3 = new Color(0.2000f, 0.1020f, 0.1490f, 1f);
    /// <summary>Border: Borders, dividers, scrollbars, inactive controls</summary>
    public static readonly Color Night4 = new Color(0.2902f, 0.1529f, 0.2078f, 1f);
    /// <summary>Fog: Comments, placeholders, disabled text</summary>
    public static readonly Color Petal0 = new Color(0.6196f, 0.5490f, 0.6000f, 1f);
    /// <summary>Dim: Secondary text, captions, line numbers</summary>
    public static readonly Color Petal1 = new Color(0.7255f, 0.6275f, 0.6549f, 1f);
    /// <summary>Ink: Main text</summary>
    public static readonly Color Petal2 = new Color(0.9451f, 0.8745f, 0.8902f, 1f);
    /// <summary>Bright: Selected and emphasised text</summary>
    public static readonly Color Petal3 = new Color(1.0000f, 0.9569f, 0.9647f, 1f);
    /// <summary>Deep Rose: Primary buttons, active toggles, focus fill</summary>
    public static readonly Color Bloom0 = new Color(0.7686f, 0.4196f, 0.4706f, 1f);
    /// <summary>Rose: Headings, accent bars, cursor, keywords</summary>
    public static readonly Color Bloom1 = new Color(0.9059f, 0.6392f, 0.6784f, 1f);
    /// <summary>Blush: Links, highlights</summary>
    public static readonly Color Bloom2 = new Color(0.9529f, 0.7569f, 0.7882f, 1f);
    /// <summary>Storm: Danger buttons and fills (crashes, delete)</summary>
    public static readonly Color Storm = new Color(0.7686f, 0.3294f, 0.4706f, 1f);
    /// <summary>Thunder: Errors, deletions</summary>
    public static readonly Color Red = new Color(0.9255f, 0.4784f, 0.5961f, 1f);
    /// <summary>Sunset: Warnings, numbers, modified</summary>
    public static readonly Color Amber = new Color(0.9412f, 0.6392f, 0.3490f, 1f);
    /// <summary>Clear: Success, strings, additions</summary>
    public static readonly Color Green = new Color(0.5608f, 0.8392f, 0.6471f, 1f);
    /// <summary>Mist: Types, info</summary>
    public static readonly Color Cyan = new Color(0.4706f, 0.7608f, 0.7529f, 1f);
    /// <summary>Rain: Functions, information</summary>
    public static readonly Color Blue = new Color(0.4000f, 0.5804f, 0.8510f, 1f);
    /// <summary>Sky: Bright blue, properties</summary>
    public static readonly Color Sky = new Color(0.5490f, 0.6902f, 0.9098f, 1f);
    /// <summary>Lilac: Constants, panel messages</summary>
    public static readonly Color Lilac = new Color(0.7255f, 0.6275f, 0.9412f, 1f);
    /// <summary>Dusk: Night-time accent, decorators</summary>
    public static readonly Color Dusk = new Color(0.5490f, 0.4196f, 0.7804f, 1f);
    /// <summary>Snow: Cool white, operators</summary>
    public static readonly Color Snow = new Color(0.8784f, 0.9020f, 0.9608f, 1f);

    public static Color Background => Night1;
    public static Color Surface => Night2;
    public static Color Raised => Night3;
    public static Color Frame => Night0;
    public static Color Border => Night4;
    public static Color Text => Petal2;
    public static Color TextMuted => Petal1;
    public static Color TextFaint => Petal0;
    public static Color TextBright => Petal3;
    public static Color Accent => Bloom1;
    public static Color AccentStrong => Bloom0;
    public static Color Link => Bloom2;
    public static Color Error => Red;
    public static Color Danger => Storm;
    public static Color Warning => Amber;
    public static Color Success => Green;
    public static Color Info => Blue;
    public static Color Cursor => Bloom1;
    public static Color Selection => Night3;
    public static Color SelectionText => Petal3;
}
