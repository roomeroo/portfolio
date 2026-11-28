# Proposal

## Why

The hero status panel currently says "aprendiendo ia & big data" and ends with a live "hora local" line. The clock adds little for a recruiter, and "ia" is vague for a data-analyst profile. Turning the "aprendiendo" line into a terminal that types, erases and retypes several topics says "I'm learning several data things" in one line, makes the panel feel more alive, and keeps it compact.

## What Changes

- **BREAKING (visual)**: Remove the "hora local HH:MM" line from the status panel, along with its live clock script and the time zone it used.
- "aprendiendo" becomes the last line of the panel. Instead of the fixed "ia & big data", it shows **one topic at a time** with a blinking terminal caret right after the text.
- The topic animates like someone typing in a terminal: it types itself character by character, pauses, erases itself backwards, and the next topic is typed. It loops forever.
- Initial topic list (Spanish, lowercase, mono style), editable in profile data:
  - "machine learning"
  - "big data"
  - "apache spark"
  - "deep learning"
  - "estadística"
  - "data engineering"
- "ia" is replaced by "machine learning" everywhere the learning focus is shown. In About, the "enfoque" fact changes from "análisis de datos · ia & big data" to "análisis de datos · machine learning & big data".
- Accessibility: with reduced motion the line shows the first topic statically (no typing, no blinking). Screen readers get the full topic list as plain text, never the typing frames.
- Without JavaScript the line shows the first topic, so the panel never shows an empty value.

## Out of scope

- English versions of the topics: `add-i18n` already covers moving every status-panel string into per-locale dictionaries; the topic list moves with it.
- Any change to the other lines (disponible, rol, ubicación), to the panel's position, or to its visibility rules (still hidden below 1024px).
- Showing the rotating topics anywhere other than the status panel (marquee, About).
- Changing the marquee items.

## Capabilities

### New Capabilities

_None._

### Modified Capabilities

- `status-panel`: the panel no longer shows local time; the "aprendiendo" line becomes a looping type/erase animation over a list of topics, and the blinking caret moves to that line.
- `about-section`: the "enfoque" quick fact says "machine learning & big data" instead of "ia & big data".

## Impact

- `src/components/StatusPanel.astro`: drop the clock line, render the rotating topic line with caret and a screen-reader text.
- `src/scripts/status-clock.ts`: deleted. New small vanilla script (e.g. `src/scripts/status-typewriter.ts`) for the animation.
- `src/data/profile.ts`: `learning` string replaced by a topic list plus a short focus label for About; `timezone` removed (only the clock used it).
- `src/data/about.ts`: "enfoque" fact reads the new focus label.
- No new dependencies.
