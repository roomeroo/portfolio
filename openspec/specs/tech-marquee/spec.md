# tech-marquee Specification

## Purpose

Defines the accent-coloured scrolling band at the bottom of the hero that mixes technologies, location, developer jokes and icons to give the page movement and personality.

## Requirements

### Requirement: Infinite horizontal scroll
The marquee SHALL be a full-bleed accent band that scrolls its items horizontally in a seamless infinite loop at a configurable speed, with items separated by a "//" mark.

#### Scenario: Seamless loop
- **WHEN** the animation reaches the end of the first copy of the items
- **THEN** it continues without a visible jump

#### Scenario: Reduced motion
- **WHEN** the visitor prefers reduced motion
- **THEN** the band is static

### Requirement: Weighted random selection
On each build the marquee SHALL pick a sequence of items at random from the configured pool, lowering the probability of items that appeared recently so repeats are rare but still possible.

#### Scenario: Recent item penalty
- **WHEN** an item was picked in one of the last few positions
- **THEN** its chance of being picked again is reduced but never zero

### Requirement: Text and icon items
The pool SHALL support text items (rendered as uppercase mono labels) and icon items (inline SVG drawn in the background colour) with an accessible label.

#### Scenario: Icon accessibility
- **WHEN** a screen reader reaches an icon item from the first copy
- **THEN** it announces the icon's label

### Requirement: Duplicate copy hidden from assistive tech
The duplicated items used for the seamless loop and the "//" separators SHALL be hidden from assistive technologies.

#### Scenario: Screen reader pass
- **WHEN** a screen reader reads the marquee
- **THEN** each selected item is announced at most once and separators are skipped

### Requirement: Pool reflects the owner's real profile
The marquee item pool SHALL contain only technologies the owner actually uses or is studying, with data/analytics tools well represented (at least five data-related items), alongside the existing location, humour and icon items.

#### Scenario: Data tools present
- **WHEN** the marquee renders
- **THEN** the pool includes data items such as python, sql, pandas, numpy, jupyter, machine learning or big data, and their share is comparable to web/back-end items

#### Scenario: Unused technologies removed
- **WHEN** the owner has not confirmed using a technology (e.g. kotlin, react, power bi)
- **THEN** that technology is not in the pool
