---
version: alpha
name: SmartFlow Monitor Card Design System
description: Reusable design system for real-time SmartFlow monitor views using card-first layouts with table fallback.
colors:
  background: "#F0F4F8"
  surface: "#FFFFFF"
  surfaceMuted: "#F8FAFC"
  text: "#1E293B"
  muted: "#64748B"
  border: "#E2E8F0"
  borderSubtle: "#F1F5F9"
  accent: "#2563EB"
  success: "#22C55E"
  warning: "#EAB308"
  danger: "#EF4444"
  scrollbar: "#CBD5E1"
typography:
  body:
    fontFamily: "Aptos, Segoe UI, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
  title:
    fontFamily: "Aptos Display, Segoe UI, sans-serif"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.15
  label:
    fontFamily: "Aptos, Segoe UI, sans-serif"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 1.2
rounded:
  xs: 4px
  sm: 8px
  md: 12px
  pill: 999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
components:
  monitor-page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    padding: "16px 20px"
  monitor-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: "0px"
  status-header:
    backgroundColor: "dynamic status hexColor"
    textColor: "computed via getContrastTextColor(hex)"
    rounded: "{rounded.md}"
    padding: "9px 11px"
  variable-row:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.xs}"
    padding: "2px 0"
  card-footer:
    backgroundColor: "{colors.surfaceMuted}"
    textColor: "{colors.muted}"
    rounded: "0 0 {rounded.md} {rounded.md}"
    padding: "4px 10px 6px"
  table-container:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: "0px"
---

## Overview

This system defines card-based real-time monitor views for SmartFlow. Use it when a screen displays a collection of entities such as vehicles, devices, sensors, or health checks that need quick status recognition, variables, alerts, and a table fallback.

The core interaction model is **cards first, table second**: operators scan cards for live operational state, then switch to a DevExtreme DataGrid when they need filtering, export, or dense comparison.

## Colors

### Core tokens

| Token | Value | Use |
|---|---:|---|
| `--{prefix}-bg` | `#F0F4F8` | Page background |
| `--{prefix}-text-primary` | `#1E293B` | Titles, entity names, primary values |
| `--{prefix}-text-secondary` | `#64748B` | Meta text, labels, secondary values |
| `--{prefix}-border` | `#E2E8F0` | Dividers, card footer border, table edges |
| `--{prefix}-surface` | `#FFFFFF` | Card body, table container, popover |
| `--{prefix}-surface-muted` | `#F8FAFC` | Card footer, table headers, subtle panels |

### Severity tokens

| Severity | Color | Usage |
|---|---:|---|
| Critical / severity 2 | `#EF4444` | Alert row border, tab glow, urgent icon |
| Warning / severity 1 | `#EAB308` | Alert row border, caution icon |
| Normal / severity 0 | `#22C55E` | Healthy rule indicator |

### Dynamic status colors

Status colors come from the distribution tree `hexColor`. Do not hardcode operational status palettes per screen. Use shared telemetry helpers:

- `getContrastTextColor(hex)` for AA-compliant header text.
- `getStatusBadgeColors(hex)` for soft table and popover badges.
- `telDarken(rgb, 0.15)` for the entity-name band in two-tone headers.
- `telLighten(rgb, 0.10)` for the status-name band in two-tone headers.

## Typography

Use compact UI typography optimized for dense monitoring, not marketing copy.

- Page title: 24px / 700, tight line height.
- Card entity name: 13–14px / 700, single-line truncation.
- Status label: 11–12px / 600.
- Variable rows: 11px / 400–600.
- Table headers: 12px / 600, color `#475569`.

Avoid center-aligned body text. Monitoring surfaces should be left-aligned except for numeric counters, compact badges, and icon-only controls.

## Layout

### Page hierarchy

```text
Page (.{prefix}-page)
├── Header (.{prefix}-header)
│   ├── Title + Cards/Table toggle
│   ├── Search box, hidden in table mode
│   └── Actions such as Reports
├── Summary strip or category tabs
├── Card view container with GridStack cards
└── Table view container with DevExtreme DataGrid
```

### Page rules

- Use `min-height: calc(100vh - 60px)`.
- Use `padding: 16px 20px` on desktop.
- Collapse header controls into stacked rows below 640px.
- Hide card search in table mode; the DataGrid owns table search.

### GridStack breakpoints

| Window width | Columns |
|---:|---:|
| 500px | 1 |
| 768px | 2 |
| 1024px | 3 |
| 1400px | 4 |
| 1800px | 5 |
| 2200px | 6 |

Use a fixed `cellHeight` around 280px for uniform cards. Disable resize unless a view explicitly requires custom card sizes.

## Elevation & Depth

| Token | Value | Usage |
|---|---|---|
| `--{prefix}-shadow-sm` | `0 1px 3px rgba(0,0,0,0.08)` | Resting cards and tables |
| `--{prefix}-shadow-md` | `0 4px 12px rgba(0,0,0,0.10)` | Hovered cards |
| `--{prefix}-shadow-lg` | `0 8px 24px rgba(0,0,0,0.12)` | Popovers and overlays |

Cards lift with `transform: translateY(-2px)` on hover. Do not resize cards on hover.

## Shapes

- Cards, tables, popovers: 12px radius.
- Variable row hover target: 4px radius.
- Badges and operator avatars: pill/circle radius.
- Disconnected overlay: bottom corners only, matching card radius.

## Components

### CSS variable starter

```css
:root {
  --{prefix}-bg: #f0f4f8;
  --{prefix}-card-radius: 12px;
  --{prefix}-shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.08);
  --{prefix}-shadow-md: 0 4px 12px rgba(0, 0, 0, 0.1);
  --{prefix}-shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.12);
  --{prefix}-transition: 0.25s ease;
  --{prefix}-text-primary: #1e293b;
  --{prefix}-text-secondary: #64748b;
  --{prefix}-border: #e2e8f0;
}
```

Use a short view prefix such as `vsm-` for Vehicular Status Monitor or `hmc-` for Health Monitor Cards.

### Header

The header contains the page title, a DevExtreme `dxButtonGroup` for Cards/Table, a card-mode search box, and action buttons. Use `stylingMode: 'outlined'` for the view toggle.

### Summary strip and category tabs

Use a compact strip directly below the header to summarize entity counts by status or branch. When a category has active alarms, apply an alarm glow to the tab border. Reserve red glow for active critical alarms only.

### Monitor card

Each card has three fixed regions:

1. **Status header** colored by backend status.
2. **Body** with scrollable variable rows.
3. **Footer** with alert icons and optional operator avatar.

The body should flex to fill available height; the footer uses `margin-top: auto` so it remains anchored.

### Card header

- Use backend `icon` property for status icon.
- Compute text contrast using `getContrastTextColor()`.
- Header click opens the entity details popover.
- Pin or action button sits on the right and should not block header click events accidentally.

### Variable rows

Rows are compact, clickable, and visually quiet until they need attention. Add a `3px` left border when a rule is triggered:

- `#EF4444` for severity 2.
- `#EAB308` for severity 1.
- `#22C55E` for severity 0.

### Card footer

Footer background is `#F8FAFC` with a top border `#E2E8F0`. Alert icons appear left to right: notification bell first, then rule-triggered variable icons. The operator avatar sits at the right edge when assigned.

### Disconnected overlay

Offline entities show a translucent blurred overlay over body and footer only, never over the colored status header. Use `rgba(241,245,249,0.88)` with `backdrop-filter: blur(2px)`.

### Table view

Use DevExtreme 24 DataGrid via `defaultDataGridConfiguration_defRecords_v24()` with built-in Excel export. The table container is a white 12px-radius surface with `shadow-sm` and horizontal overflow handling.

### Popover

Entity detail popovers are 360px wide, white, 12px radius, `shadow-lg`, and animate from `translateY(8px)` to `0`. They close on outside click and on scroll capture.

## Motion

- Standard transition token: `0.25s ease`.
- Popover open/close: `0.20s ease`.
- Card hover: shadow plus `translateY(-2px)`.
- Alarm tab glow: `1.2s infinite alternate`.
- Respect reduced motion by disabling transforms and repeated glows.

## Implementation Guidelines

### Real-time update performance

For 50+ entities receiving frequent data:

1. Update only changed DOM elements for sensor values and alert icons.
2. Rebuild a card only for structural changes: status, online/offline, or employee assignment.
3. Use `CustomStore.push()` for DataGrid updates instead of full table refreshes.

### File structure

```text
SmartFlow/
├── Controllers/{Module}/{View}Controller.cs
├── Views/{Module}/{ViewName}.cshtml
├── wwwroot/js/{Module}/{ViewName}/
│   ├── {ViewName}Enum.js
│   ├── {ViewName}.js
│   └── {ViewName}Table.js
└── wwwroot/css/{Module}/{ViewName}.css
```

Register views that use DevExtreme 24 in `ViewsThatUseDevExtremeVersion.cs` under `views24`.

## Accessibility

- Ensure dynamic status header text passes WCAG AA via `getContrastTextColor()`.
- All icon-only actions need accessible labels.
- Keyboard focus must be visible on buttons, card actions, variable rows, and table controls.
- Do not communicate severity by color alone; pair colored borders/icons with labels or tooltips.
- Offline overlays need readable text and should not hide the entity identity in the header.

## Do's and Don'ts

### Do

- Keep cards compact and scannable.
- Use backend status colors consistently.
- Preserve Cards/Table parity for all monitor screens.
- Use granular updates for live values.
- Keep prefixes short and view-specific.

### Don't

- Rebuild all cards for every sensor tick.
- Cover the status header with the disconnected overlay.
- Invent local status color palettes when `hexColor` exists.
- Use large marketing-style cards or excessive whitespace.
- Put table-specific search controls in card mode.
