# Changelog

## Unreleased

### Fixed

- `DateTime.toIsoString` printed the wall-clock time of a non-UTC zone with a `Z` suffix,
  naming the wrong instant. It now appends the zone's offset (`+01:00`, `-04:30`; `Z` for UTC).
- `DateTime.fromIsoString` rejected fractional seconds (`14:30:00.123456+01:00`, what Python's
  `isoformat()` writes). They are now read to the millisecond.

## 1.2.0

### Changed

- `DateTime` now uses `Date.monthToNumber` instead of its own private copy.
  No API change.

### Fixed

- `DateTime.Relative.format` and `autoFormat` returned `""` on `canopy/native`.
  Hermes ships `Intl` without `Intl.RelativeTimeFormat`, so the FFI threw and
  swallowed the error. The FFI now reports "cannot format" (also for a locale
  Intl rejects), and both functions fall back to `formatEnglish`. Verified on
  the Android emulator (Hermes, bytecode 96): `"3 hours ago"`, `"yesterday"`,
  `"5 minutes ago"`. Locale-aware output still needs a host with
  `Intl.RelativeTimeFormat` (browsers, Node); on Hermes it is English.

### Added

- `DateTime.Relative.formatEnglish : NumericStyle -> RelativeStyle -> Unit -> Duration -> String`.
  Pure, Intl-free English relative time that matches `Intl.RelativeTimeFormat`
  for `"en"` in every numeric mode and style (`"3 hours ago"`, `"in 5 min."`,
  `"3h ago"`, `"yesterday"`, `"next wk."`). A test checks it against Node's
  Intl for every unit, style and numeric mode.
- `DateTime.Relative.short : Time.Posix -> Time.Posix -> String`. A pure,
  Intl-free compact label for a past instant measured from `now`:
  `"just now"`, `"5m ago"`, `"3h ago"`, `"2d ago"` (units truncate). It
  returns `""` when the instant is non-positive or after `now`.

### Migration

- `canopy/clock` is retired; this replaces it. Move from `Native.Clock` to
  `canopy/time` plus this package:
  - `Clock.now : Task Native.Module.Error Int` becomes
    `Time.now : Task x Time.Posix` (use `Task.perform`; it cannot fail, and
    it needs no native module because every JS host has `Date.now()`).
    Use `Time.posixToMillis` where you store epoch milliseconds.
  - `Clock.relativeLabel nowMs thenMs` becomes
    `DateTime.Relative.short (Time.millisToPosix nowMs) (Time.millisToPosix thenMs)`.
    The output is identical.
  - In the app's canopy.json, drop `canopy/clock` and add `canopy/time` and
    `canopy/datetime`. Re-run autolink so the `Clock` native module is no
    longer linked.

## 1.1.0

### Added

- `Date.monthToNumber : Time.Month -> Int` (Jan = 1 .. Dec = 12). It already
  existed internally and is now exposed.
- `Date.numberToMonth : Int -> Time.Month` (1 = Jan .. 12 = Dec). Numbers
  outside 1-12 are clamped: below 1 gives `Time.Jan`, above 12 gives
  `Time.Dec`. Before, the private version mapped every number other than
  1-11 to `Time.Dec`, so `0` gave `Time.Dec`. No public function was affected,
  because the old behaviour was only reachable internally with valid months.

### Migration

- None. This is an additive release. Packages that kept their own month
  tables (for example `canopy/date-ui` 1.x) can switch to these functions.

## 1.0.0

- First release: `Date`, `DateTime`, `Duration`, `DateTime.Format`,
  `DateTime.Relative`.
