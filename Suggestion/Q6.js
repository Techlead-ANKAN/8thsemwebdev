/**
Difference between exports and module.exports (3 Key Points)

1. Nature
    exports → reference (alias) of module.exports
    module.exports → actual object that gets exported

2. Reassignment
    exports = {} ❌ does NOT work (breaks link)
    module.exports = {} ✅ works correctly

3. Usage
    exports.a = 10  → used to add properties
    module.exports = {} → used to export full object/function

If module.exports was written 2 times in a file then the last one will be calculated only.
*/