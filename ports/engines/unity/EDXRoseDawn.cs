// E_DX Rose Dawn 1.0.6
// https://github.com/Edx-X11/E_DX-Rose (MIT). Made by build/build.js from palette.json.
// Drop into Assets/ (any folder). Use EDXRoseDawn.Night1, EDXRoseDawn.Accent, ... from C#.
// Works in normal Unity scripts and UdonSharp field values (Color is supported there).
using UnityEngine;

public static class EDXRoseDawn
{
    /// <summary>Deep Night: Outer frame, title bars, terminal and editor gutters</summary>
    public static readonly Color Night0 = new Color(0.9373f, 0.8863f, 0.8980f, 1f);
    /// <summary>Night: Main background</summary>
    public static readonly Color Night1 = new Color(0.9843f, 0.9569f, 0.9608f, 1f);
    /// <summary>Panel: Panels, cards, sidebars, inactive tabs</summary>
    public static readonly Color Night2 = new Color(0.9608f, 0.9137f, 0.9255f, 1f);
    /// <summary>Raised: Buttons, hover, selection, active line</summary>
    public static readonly Color Night3 = new Color(0.9255f, 0.8510f, 0.8706f, 1f);
    /// <summary>Border: Borders, dividers, scrollbars, inactive controls</summary>
    public static readonly Color Night4 = new Color(0.8627f, 0.7529f, 0.7804f, 1f);
    /// <summary>Fog: Comments, placeholders, disabled text</summary>
    public static readonly Color Petal0 = new Color(0.5412f, 0.4431f, 0.5020f, 1f);
    /// <summary>Dim: Secondary text, captions, line numbers</summary>
    public static readonly Color Petal1 = new Color(0.4157f, 0.3176f, 0.3765f, 1f);
    /// <summary>Ink: Main text</summary>
    public static readonly Color Petal2 = new Color(0.2275f, 0.1412f, 0.1882f, 1f);
    /// <summary>Bright: Selected and emphasised text</summary>
    public static readonly Color Petal3 = new Color(0.1333f, 0.0706f, 0.1020f, 1f);
    /// <summary>Deep Rose: Primary buttons, active toggles, focus fill</summary>
    public static readonly Color Bloom0 = new Color(0.5765f, 0.2471f, 0.3255f, 1f);
    /// <summary>Rose: Headings, accent bars, cursor, keywords</summary>
    public static readonly Color Bloom1 = new Color(0.6353f, 0.2902f, 0.3725f, 1f);
    /// <summary>Blush: Links, highlights</summary>
    public static readonly Color Bloom2 = new Color(0.5412f, 0.2039f, 0.2863f, 1f);
    /// <summary>Storm: Danger buttons and fills (crashes, delete)</summary>
    public static readonly Color Storm = new Color(0.6902f, 0.2118f, 0.3686f, 1f);
    /// <summary>Thunder: Errors, deletions</summary>
    public static readonly Color Red = new Color(0.7216f, 0.2196f, 0.3098f, 1f);
    /// <summary>Sunset: Warnings, numbers, modified</summary>
    public static readonly Color Amber = new Color(0.6039f, 0.3529f, 0.0588f, 1f);
    /// <summary>Clear: Success, strings, additions</summary>
    public static readonly Color Green = new Color(0.1569f, 0.4549f, 0.2902f, 1f);
    /// <summary>Mist: Types, info</summary>
    public static readonly Color Cyan = new Color(0.1412f, 0.4392f, 0.4314f, 1f);
    /// <summary>Rain: Functions, information</summary>
    public static readonly Color Blue = new Color(0.2039f, 0.3804f, 0.6784f, 1f);
    /// <summary>Sky: Bright blue, properties</summary>
    public static readonly Color Sky = new Color(0.2157f, 0.4039f, 0.7020f, 1f);
    /// <summary>Lilac: Constants, panel messages</summary>
    public static readonly Color Lilac = new Color(0.4510f, 0.3137f, 0.7216f, 1f);
    /// <summary>Dusk: Night-time accent, decorators</summary>
    public static readonly Color Dusk = new Color(0.4196f, 0.2784f, 0.6510f, 1f);
    /// <summary>Snow: Cool white, operators</summary>
    public static readonly Color Snow = new Color(0.3333f, 0.3765f, 0.4392f, 1f);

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
