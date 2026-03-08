// Canopy DateTime Format FFI -- Intl.DateTimeFormat wrapper
//
// Imported in DateTime/Format.can via:
//   foreign import javascript "external/format.js" as FormatFFI


/**
 * Format a timestamp using the browser's Intl.DateTimeFormat API.
 *
 * Takes a locale string, an options object (as a list of key-value pairs),
 * and epoch milliseconds. Returns the formatted string.
 *
 * @canopy-type String -> List (String, String) -> Int -> String
 * @name formatLocale
 */
var formatLocale = F3(function(locale, optionsList, epochMillis)
{
    var options = {};
    while (optionsList.b)
    {
        var pair = optionsList.a;
        options[pair.a] = pair.b;
        optionsList = optionsList.b;
    }
    try
    {
        var formatter = new Intl.DateTimeFormat(locale, options);
        return formatter.format(new Date(epochMillis));
    }
    catch (e)
    {
        return "";
    }
});
