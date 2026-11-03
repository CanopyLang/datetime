// Canopy DateTime Relative FFI -- Intl.RelativeTimeFormat wrapper
//
// Imported in DateTime/Relative.can via:
//   foreign import javascript "external/relative.js" as RelativeFFI
//
// Returns Nothing when the host cannot format: no Intl.RelativeTimeFormat (Hermes,
// the engine behind canopy/native, ships Intl without it, and the native Intl shim
// throws for it), or the locale/options are rejected. DateTime.Relative.format then
// falls back to the pure English formatter (formatEnglish), so the result is never
// a silent "".


/**
 * Format a value as relative time using Intl.RelativeTimeFormat.
 *
 * @canopy-type String -> String -> String -> Int -> String -> Maybe String
 * @name formatRelative
 */
var formatRelative = F5(function(locale, numeric, style, value, unit)
{
    if (typeof Intl === "undefined" || Intl === null || typeof Intl.RelativeTimeFormat !== "function")
    {
        return _Maybe_Nothing;
    }
    try
    {
        var formatter = new Intl.RelativeTimeFormat(locale, {
            numeric: numeric,
            style: style
        });
        var result = formatter.format(value, unit);
        return (typeof result === "string" && result.length > 0) ? _Maybe_Just(result) : _Maybe_Nothing;
    }
    catch (e)
    {
        return _Maybe_Nothing;
    }
});
