# canopy/datetime

Date, DateTime, and Duration types with formatting, arithmetic, parsing, and locale-aware display for [Canopy](https://canopy-lang.org/).

## Overview

Canopy's `canopy/time` package provides a minimal `Time.Posix` and `Time.Zone` for working with absolute points in time. This package builds on top of it to provide:

- **`Date`** -- Calendar dates (year, month, day) with no time or zone. Based on Rata Die internally for trivial arithmetic.
- **`DateTime`** -- Convenience wrapper pairing `Time.Posix` with `Time.Zone` for ergonomic date-time operations.
- **`Duration`** -- Fixed time spans (days, hours, minutes, seconds, milliseconds) for arithmetic and relative formatting.
- **`DateTime.Format`** -- Pattern-based formatting (pure Canopy) and locale-aware formatting via `Intl.DateTimeFormat`.
- **`DateTime.Relative`** -- Relative time strings ("3 hours ago", "yesterday") via `Intl.RelativeTimeFormat`, with a pure English fallback for hosts without it (Hermes).

## Install

```
canopy install canopy/datetime
```

## Quick Start

```canopy
import Date
import DateTime
import DateTime.Format as Format
import DateTime.Relative as Relative
import Duration
import Time


-- Create a date
marchEighth =
    Date.fromCalendarDateClamped 2026 Time.Mar 8


-- Date arithmetic
threeWeeksLater =
    Date.addDays 21 marchEighth


-- Pattern-based formatting (pure Canopy)
formatted =
    Format.formatDate "EEEE, MMMM d, yyyy" marchEighth
    -- "Sunday, March 8, 2026"


-- ISO formatting
iso =
    Date.toIsoString marchEighth
    -- "2026-03-08"


-- Duration arithmetic
meetingLength =
    Duration.fromComponents
        { days = 0, hours = 1, minutes = 30, seconds = 0, milliseconds = 0 }

doubled =
    Duration.scale 2 meetingLength    -- 3 hours


-- Relative time formatting (async, uses Intl API)
threeHoursAgo =
    Relative.format
        Relative.defaultRelativeOptions
        Relative.Hours
        (Duration.hours -3)
    -- Task.succeed "3 hours ago"
```

## Modules

### Date

Pure Canopy calendar date operations. Create, extract, compare, and perform arithmetic on dates without worrying about time zones or times.

`Date.monthToNumber` and `Date.numberToMonth` convert between `Time.Month` and
calendar month numbers (Jan = 1 .. Dec = 12). `numberToMonth` clamps numbers
outside 1-12 (below 1 gives `Time.Jan`, above 12 gives `Time.Dec`), so
validate first when bad input must be rejected. UI packages such as
`canopy/date-ui` build on these instead of carrying their own calendar math.

### DateTime

Wraps `Time.Posix` and `Time.Zone` for convenient date-time operations including ISO 8601 parsing, arithmetic with Durations, and component extraction.

### Duration

Fixed time spans stored as milliseconds. Supports creation from components, arithmetic, comparison, and conversion.

### DateTime.Format

Two formatting approaches:
- **Pattern-based** (`formatDate`, `formatDateTime`): Pure Canopy using Unicode CLDR pattern strings with English month/weekday names.
- **Locale-aware** (`formatDateLocale`, `formatDateTimeLocale`): Uses `Intl.DateTimeFormat` for culturally correct output in any locale.

### DateTime.Relative

Relative time formatting using `Intl.RelativeTimeFormat`. Produces locale-aware strings like "3 hours ago", "in 2 days", or "yesterday".

Hermes (the `canopy/native` engine) has no `Intl.RelativeTimeFormat`. There,
and for a locale Intl rejects, `format` and `autoFormat` fall back to
`formatEnglish`, which gives the same output as Intl's `"en"` locale. Call
`formatEnglish numeric style unit duration` directly when you want that output
synchronously on every target.

`DateTime.Relative.short now instant` is the pure, synchronous alternative for
compact timestamps: `"just now"`, `"5m ago"`, `"3h ago"`, `"2d ago"`. It does
not use Intl, so it works on every target (including native hosts), and it
returns `""` for a non-positive instant or one after `now` (clock skew). Read
the current time with `Time.now` from `canopy/time`:

```canopy
type Msg = GotNow Time.Posix

Task.perform GotNow Time.now

Relative.short model.now line.addedAt   -- "5m ago"
```

## Dependencies

- `canopy/core` 1.0.0
- `canopy/time` 1.0.0

## License

BSD-3-Clause
