// Canopy DateTime Relative FFI -- Intl.RelativeTimeFormat wrapper
//
// Imported in DateTime/Relative.can via:
//   foreign import javascript "external/relative.js" as RelativeFFI


/**
 * Format a value as relative time using Intl.RelativeTimeFormat.
 *
 * @canopy-type String -> String -> String -> Int -> String -> String
 * @name formatRelative
 */
var formatRelative = F5(function(locale, numeric, style, value, unit)
{
    try
    {
        var formatter = new Intl.RelativeTimeFormat(locale, {
            numeric: numeric,
            style: style
        });
        return formatter.format(value, unit);
    }
    catch (e)
    {
        return "";
    }
});
