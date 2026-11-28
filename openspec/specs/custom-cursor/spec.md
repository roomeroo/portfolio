# custom-cursor Specification

## Purpose

Defines the decorative custom cursor (a dot plus a blurred trailing circle using difference blending) shown on devices with a precise pointer.

## Requirements

### Requirement: Only on fine-pointer devices
The custom cursor SHALL activate only when the device supports hover and a fine pointer; otherwise the native cursor remains and no cursor elements are visible.

#### Scenario: Touch device
- **WHEN** the site is opened on a phone
- **THEN** no custom cursor elements are shown

#### Scenario: Desktop with mouse
- **WHEN** the site is opened with a mouse
- **THEN** the native cursor is hidden and a white dot follows the pointer exactly

### Requirement: Trailing circle
A larger blurred circle SHALL follow the pointer with easing that feels the same regardless of display refresh rate, and SHALL stop animating once it catches up.

#### Scenario: High refresh display
- **WHEN** the pointer moves on a 144 Hz display
- **THEN** the trail lags behind by the same perceived amount as on 60 Hz

#### Scenario: Reduced motion
- **WHEN** the visitor prefers reduced motion
- **THEN** the trail follows the pointer without lag or scale transitions

### Requirement: Hover state on interactive elements
When the pointer is over a link, button, `[role="button"]` or `summary`, the dot and trail SHALL grow; they SHALL shrink back when the pointer leaves all interactive elements.

#### Scenario: Hover link
- **WHEN** the pointer enters a link
- **THEN** the dot scales up and returns to normal when the pointer leaves

### Requirement: Cursor is decorative
The cursor elements SHALL be hidden from assistive technologies and SHALL never intercept pointer events.

#### Scenario: Clicking through
- **WHEN** the visitor clicks while the cursor overlaps a link
- **THEN** the link receives the click
