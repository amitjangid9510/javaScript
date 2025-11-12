/*
=====================================================================
📘 JAVASCRIPT DATE METHODS — EXAMPLES BY CATEGORY (ES1 → ES2025)
=====================================================================
💡 Categories:
1. MUTABLE METHODS       → Change the Date instance directly
2. IMMUTABLE METHODS     → Return new values or info (don’t mutate)
3. STATIC METHODS        → Called on Date constructor
4. PROTOTYPE METHODS     → Inherited from Date.prototype
=====================================================================
*/


/*
=====================================================================
     🔧 MUTABLE METHODS         | ES Version   
=====================================================================
*/

const date = new Date();

// ES1 — setFullYear(year, [month], [day])
date.setFullYear(2025, 10, 6); 
console.log(date.toDateString()); // "Thu Nov 06 2025"

// ES1 — setMonth(monthIndex [, day])
date.setMonth(0); // January
console.log(date.getMonth()); // 0

// ES1 — setDate(day)
date.setDate(15);
console.log(date.getDate()); // 15

// ES1 — setHours(hours [, min, sec, ms])
date.setHours(10, 30, 0);
console.log(date.getHours()); // 10

// ES1 — setMinutes(minutes [, sec, ms])
date.setMinutes(45);
console.log(date.getMinutes()); // 45

// ES1 — setSeconds(seconds [, ms])
date.setSeconds(20);
console.log(date.getSeconds()); // 20

// ES1 — setMilliseconds(ms)
date.setMilliseconds(500);
console.log(date.getMilliseconds()); // 500

// ES1 — setTime(milliseconds)
date.setTime(Date.now());
console.log(date.getTime()); // timestamp

// ✅ Note: All `set*()` methods mutate the Date instance.


/*
=====================================================================
     🧩 IMMUTABLE METHODS       | ES Version   
=====================================================================
*/

const now = new Date();

// ES1 — getFullYear()
console.log(now.getFullYear()); // 2025

// ES1 — getMonth() (0–11)
console.log(now.getMonth()); // e.g. 10 for November

// ES1 — getDate() (1–31)
console.log(now.getDate());

// ES1 — getDay() (0–6, Sunday=0)
console.log(now.getDay());

// ES1 — getHours(), getMinutes(), getSeconds(), getMilliseconds()
console.log(now.getHours(), now.getMinutes(), now.getSeconds());

// ES1 — getTime() → timestamp in milliseconds
console.log(now.getTime());

// ES1 — getTimezoneOffset() → minutes difference from UTC
console.log(now.getTimezoneOffset());

// ES1 — getUTC*() → UTC-based versions
console.log(now.getUTCFullYear(), now.getUTCMonth());

// ES1 — toDateString(), toTimeString()
console.log(now.toDateString()); // "Thu Nov 06 2025"
console.log(now.toTimeString()); // "14:22:01 GMT+0530 (India Standard Time)"

// ES1 — toISOString() (ES5+ standardized ISO format)
console.log(now.toISOString()); // "2025-11-06T08:52:20.000Z"

// ES1 — toLocaleString(), toLocaleDateString(), toLocaleTimeString()
console.log(now.toLocaleString("en-IN")); // "06/11/2025, 2:22:01 pm"
console.log(now.toLocaleDateString("en-GB")); // "06/11/2025"
console.log(now.toLocaleTimeString("en-US")); // "2:22:01 PM"

// ES1 — toUTCString()
console.log(now.toUTCString()); // "Thu, 06 Nov 2025 08:52:20 GMT"

// ES1 — valueOf()
console.log(now.valueOf()); // same as getTime()

// ES1 — toString()
console.log(now.toString()); // "Thu Nov 06 2025 14:22:01 GMT+0530 (India Standard Time)"


/*
=====================================================================
     ⚙️ STATIC METHODS           | ES Version   
=====================================================================
*/

// ES1 — Date.now() → current timestamp (ms)
console.log(Date.now()); // 1730892725000

// ES1 — Date.parse(string) → timestamp
console.log(Date.parse("2025-11-06T10:00:00Z")); // 1762423200000

// ES1 — Date.UTC(year, month, day, hrs, min, sec, ms)
console.log(Date.UTC(2025, 10, 6, 10, 0, 0)); // UTC timestamp

// ES1 — Date constructor can be used directly
const specific = new Date("2025-12-31T23:59:59");
console.log(specific.toISOString()); // "2025-12-31T18:29:59.000Z"


/*
=====================================================================
     🧱 PROTOTYPE METHODS        | ECMAScript Version   
=====================================================================
*/

console.log(Object.getOwnPropertyNames(Date.prototype));
/* OUTPUT (Shortened)
[
  'constructor', 'toString', 'toDateString', 'toTimeString', 
  'toISOString', 'toUTCString', 'toLocaleString', 
  'toLocaleDateString', 'toLocaleTimeString',
  'getTime', 'getFullYear', 'getMonth', 'getDate', 'getDay',
  'getHours', 'getMinutes', 'getSeconds', 'getMilliseconds',
  'getTimezoneOffset', 'getUTCFullYear', 'getUTCMonth',
  'getUTCDate', 'getUTCDay', 'getUTCHours', 'getUTCMinutes',
  'getUTCSeconds', 'getUTCMilliseconds',
  'setTime', 'setMilliseconds', 'setSeconds', 'setMinutes',
  'setHours', 'setDate', 'setMonth', 'setFullYear',
  'toJSON', 'valueOf'
]
*/

// ES5 — toJSON()
console.log(now.toJSON()); // "2025-11-06T08:52:20.000Z"


/*
=====================================================================
✅ CATEGORY SUMMARY
=====================================================================
| Category           | Count | Mutates? | Example Method              |
|--------------------|--------|-----------|-----------------------------|
| MUTABLE            | 8      | ✅ Yes    | setFullYear(), setTime()    |
| IMMUTABLE          | 18+    | ❌ No     | getFullYear(), toISOString()|
| STATIC             | 3      | ❌ No     | now(), parse(), UTC()       |
| PROTOTYPE          | 25+    | ✅/❌     | get*, set*, to*, valueOf()  |
|--------------------------------------------------------------|
| 🧮 TOTAL METHODS (Core + Modern) → ~35 (ES2025)
=====================================================================
*/


/*
=====================================================================
⚙️ QUICK FACTS ABOUT DATE
=====================================================================
1️⃣ Introduced in ES1 (1997)
2️⃣ Internally stores time as milliseconds since Jan 1, 1970 UTC
3️⃣ Can represent ±100,000,000 days from epoch (~±273,972 years)
4️⃣ Timezone is system-dependent (use UTC methods for universal time)
5️⃣ JavaScript `Date` is NOT immutable — set*() methods mutate
6️⃣ Use `Date.now()` or `new Date().getTime()` for timestamps
7️⃣ Use `Intl.DateTimeFormat` for advanced formatting (ES2015+)
=====================================================================
*/


/*
=====================================================================
🧠 EXAMPLES — COMMON USAGE PATTERNS
=====================================================================

// Create Dates
const d1 = new Date();                   // current date/time
const d2 = new Date("2025-11-06");       // from string
const d3 = new Date(2025, 10, 6, 10, 30); // year, month(0-based), day, hour, min

// Compare Dates
console.log(d2 > d1); // false
console.log(d2.getTime() === d3.getTime()); // true if same timestamp

// Add days
const addDays = (date, days) => {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
};
console.log(addDays(new Date(), 7)); // +7 days

// Difference between dates (in days)
const diffDays = (d1, d2) => (d2 - d1) / (1000 * 60 * 60 * 24);
console.log(diffDays(new Date("2025-01-01"), new Date("2025-01-31"))); // 30
=====================================================================
*/
