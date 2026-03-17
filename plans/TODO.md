# canopy/datetime — TODO

## Status: Production Ready (v1.0.0)

Date, DateTime, Duration types. Rata Die arithmetic. Pattern-based and locale-aware formatting.

---

## Features to Add

- [ ] `Date.fromWeekDate : Int -> Int -> Int -> Maybe Date` — ISO week date construction
- [ ] `Date.toWeekDate : Date -> (Int, Int, Int)` — ISO week date extraction
- [ ] `Date.fromOrdinalDate : Int -> Int -> Maybe Date` — Year + day-of-year
- [ ] `Date.easter : Int -> Date` — Easter date calculation
- [ ] `DateTime.truncate : Unit -> DateTime -> DateTime` — Truncate to unit (start of hour, day, etc.)
- [ ] `Duration.format : Duration -> String` — Human-readable duration formatting (e.g., "2h 30m")
- [ ] `Duration.parse : String -> Maybe Duration` — Parse ISO 8601 duration (P1Y2M3D)
- [ ] Interval type — represent a span between two DateTimes
- [ ] Recurring date patterns (every Monday, first of month, etc.)
- [ ] Timezone database (for offline timezone support)

---

## Test Improvements

- [ ] Excellent coverage (5 files, 1960 lines) — maintain for new additions
