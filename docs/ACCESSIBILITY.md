# Accessibility

ReFlex targets **WCAG 2.2 Level AA**. The project also aims for 48 × 48 CSS px targets and
8 px spacing between adjacent touch targets. See the design tokens and the standard.
[ReFlex design system](DESIGN.md) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## Targets

| ID | Target | How to verify |
| :--- | :--- | :--- |
| A1 | 4.5:1 for normal text and 3:1 for large text and meaningful interface graphics | Check each foreground and background pair in use, including focus and selected states. |
| A2 | Status and selection are readable without colour | Read status text, icons, patterns, and active navigation in greyscale. Check that legends are on the same screen as the records they explain. |
| A3 | Text scales to 200% without loss of content or function | Use Display & Language for the app setting. Check browser zoom separately. |
| A4 | No page-level horizontal scrolling from 320 to 1920 CSS px | Resize at 320, 768 and 1920 px. Check any deliberately scrollable component separately. |
| A5 | Data tables have captions and scoped headers | Inspect table semantics. Check that stacked records expose each field with its label. |
| A6 | Keyboard operation with visible focus | Verify the skip link, header search, content and nav order. Check focus visibility around the sticky header, action bar and dialogs. |
| A7 | English and Urdu interface text | Check locale-key parity and read representative screens using the Urdu locale right to left. |

## Status and selection

Status marks pair an icon with text. Attendance cells use fill patterns and glyphs with a text legend.
The active navigation item uses a rail, bold label, heavier icon and `aria-current`. Its white label
has 8.59:1 contrast on the fill and the rail has 3.03:1. See the token table for other pairings.
[Design system colours](DESIGN.md#2-colour-light-theme-all-ratios-computed)

## Per-screen audit

| Check | Pass condition |
| :--- | :--- |
| Contrast and colour independence | Required pairs meet the contrast targets. Every state remains understandable in greyscale. |
| Keyboard and motion | Every action is reachable. Focus stays visible and follows the reading order. Escape closes overlays and focus returns to the action that opened them. Reduced motion suppresses route and component animations. |
| Resize and reflow | Text scales to 200%. Content stays readable and operable at 320 CSS px. |
| Tables and images | Tables have captions and scoped headers. Meaningful images have alt text, and decorative images use empty alt text or are hidden from assistive technology. |
| Forms | Controls have associated names and errors are explained in text. The boxed search input uses a visually hidden label, a visible search icon and a placeholder. |
| Language | `lang` and `dir` follow the selected locale. Translated labels fit and meaningful numbers and course codes remain readable. |

## Urdu locale

Add new interface strings to both `en.json` and `ur.json` in the same commit. Keep numbers, dates
and institutional codes such as `CS3001` in Latin script. Use logical CSS properties so directional
layout mirrors for Urdu. Check text wrapping and input labels at mobile widths.

## Phase 4 verification

Run `npm test` for locale and calculation tests and `npm run check:phase4` for the keyboard,
navigation, reduced-motion, reflow and offline smoke checks. The December 6 production pass
recorded no page-level horizontal scrolling at the tested widths and checked both locales at the
app’s 200% text setting. The 320 px Urdu attendance view has wrapped navigation labels and a clipped
search placeholder at 200%. The search input still has its associated label.

The results cover Chromium and selected manual visual checks. Full screen-reader, browser-zoom,
contrast and touch-target conformance reviews across the site are still open.
[Phase 4 verification scope](phase4/PLAN.md#7-implementation-and-browser-verification)
