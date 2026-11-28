# Spec Delta

## MODIFIED Requirements

### Requirement: Terminal-style availability panel
On viewports of at least 1024px the hero SHALL show a bordered mono panel headed "// status" with key/value lines, in this order: availability, role, location and currently learning. "Currently learning" SHALL be the last line. The panel SHALL NOT show the local time. Below 1024px it SHALL be hidden.

#### Scenario: Large screen
- **WHEN** the viewport is 1024px or wider
- **THEN** the panel appears in the top-right of the hero showing "disponible sí", "rol data · full-stack", "ubicación málaga" and, last, "aprendiendo" followed by one learning topic

#### Scenario: No local time
- **WHEN** the panel renders
- **THEN** no "hora local" line or clock is shown

#### Scenario: Small screen
- **WHEN** the viewport is narrower than 1024px
- **THEN** the panel is not displayed

### Requirement: Blinking caret
The panel SHALL show a blinking terminal caret right after the current learning topic, on the "aprendiendo" line. The caret SHALL NOT blink when the visitor prefers reduced motion and SHALL be hidden from assistive technologies.

#### Scenario: Caret follows the topic
- **WHEN** the topic text grows or shrinks while being typed or erased
- **THEN** the caret stays immediately after the last visible character

#### Scenario: Reduced motion
- **WHEN** the visitor prefers reduced motion
- **THEN** the caret is shown statically

## ADDED Requirements

### Requirement: Rotating learning topics
The "aprendiendo" value SHALL show one topic at a time from an editable list (initially "machine learning", "big data", "apache spark", "deep learning", "estadística", "data engineering"). Each topic SHALL be typed character by character, stay fully visible for a pause, be erased character by character, and then the next topic SHALL be typed. After the last topic it SHALL start again with the first.

#### Scenario: Typing and erasing
- **WHEN** a visitor watches the panel for one cycle
- **THEN** they see "machine learning" typed letter by letter, held, erased letter by letter, and then "big data" typed

#### Scenario: Looping
- **WHEN** the last topic has been erased
- **THEN** the first topic is typed again

#### Scenario: Stable layout
- **WHEN** topics of different lengths are typed and erased
- **THEN** the panel keeps the same width and height and nothing around it moves

### Requirement: Learning topics without animation
When the visitor prefers reduced motion, or before or without client scripts, the "aprendiendo" value SHALL show the first topic in full and SHALL NOT type, erase or change it. The value SHALL never be empty in these cases.

#### Scenario: Reduced motion
- **WHEN** the visitor prefers reduced motion
- **THEN** the line reads "aprendiendo machine learning" and does not change

#### Scenario: JavaScript disabled
- **WHEN** the page loads without JavaScript
- **THEN** the line reads "aprendiendo machine learning"

### Requirement: Accessible learning topics
Assistive technologies SHALL receive the full list of learning topics once, as plain text (e.g. "aprendiendo: machine learning, big data, apache spark, deep learning, estadística, data engineering"), and SHALL NOT receive the intermediate typing or erasing states.

#### Scenario: Screen reader
- **WHEN** a screen-reader user reaches the "aprendiendo" line
- **THEN** all topics are announced as one list and no partial words are read or re-announced as the animation runs

### Requirement: Animation pauses in background tabs
The topic animation SHALL stop while the page is hidden and resume when the visitor returns.

#### Scenario: Tab hidden
- **WHEN** the visitor switches to another tab and later comes back
- **THEN** the animation was not running meanwhile and continues when the tab is visible again

## REMOVED Requirements

### Requirement: Live local time
**Reason**: The owner decided the local clock adds little value; the space goes to the rotating learning topics.
**Migration**: None. The time line, its clock script and the time-zone setting are removed.
