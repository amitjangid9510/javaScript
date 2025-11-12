/*
=====================================================================
📘 JAVASCRIPT REGEXP (Regular Expression) METHODS — EXAMPLES (ES1 → ES2025)
=====================================================================
💡 Categories:
1. MUTABLE METHODS       → Modify the RegExp instance (affect its state)
2. IMMUTABLE METHODS     → Return info or match results (don’t mutate original)
3. STATIC METHODS        → (Called on RegExp constructor)
4. PROTOTYPE METHODS     → (Inherited from RegExp.prototype)
=====================================================================
*/


/*
=====================================================================
     🔧 MUTABLE METHODS         | ES Version   
=====================================================================
*/

// ⚠️ RegExp objects can be “stateful” if they use the `g` (global) or `y` (sticky) flags.
// The `.lastIndex` property changes after each match, making RegExp *mutable* in those cases.

const regex = /Amit/g; // 'g' makes it stateful
const str = "Amit loves JavaScript. Amit codes daily.";

console.log(regex.lastIndex); // 0
regex.exec(str); // first match
console.log(regex.lastIndex); // > 4 (mutated)
regex.exec(str); // next match
console.log(regex.lastIndex); // updated again

// You can manually reset it
regex.lastIndex = 0; // resets for fresh search


/*
=====================================================================
     🧩 IMMUTABLE METHODS       | ES Version   
=====================================================================
*/

const pattern = /JavaScript/i;
const text = "I love JAVASCRIPT!";

// ES1 — test() → returns boolean
console.log(pattern.test(text)); // true

// ES1 — exec() → returns match object or null
const result = pattern.exec(text);
console.log(result); // ["JAVASCRIPT"]

// ES6 — RegExp used with String.prototype.match()
console.log("Amit loves JavaScript".match(/JavaScript/)); // ["JavaScript"]

// ES6 — matchAll() (introduced in ES2020)
for (const match of "abc1abc2".matchAll(/abc(\d)/g)) {
  console.log(match[0], match[1]); // "abc1" "1", "abc2" "2"
}

// ES6 — replace() and replaceAll() with regex
console.log("abc abc".replace(/a/g, "A")); // "Abc Abc"
console.log("abc abc".replaceAll(/abc/g, "XYZ")); // ES2021 → "XYZ XYZ"

// ES6 — split() with regex
console.log("one,two;three".split(/[,;]/)); // ["one", "two", "three"]

// ES6 — search() with regex
console.log("Find Amit in this text".search(/Amit/)); // 5


/*
=====================================================================
     ⚙️ STATIC METHODS           | ES Version   
=====================================================================
// ES1 → RegExp() constructor
=====================================================================
*/

// Create new regex dynamically
const dyn = new RegExp("amit", "gi");
console.log(dyn.test("Hello AMIT")); // true

// ES6 — RegExp.escape() (Stage 3 proposal — not yet standard)
// Example (future spec): safely escape user input
// const safe = RegExp.escape(".*+?^${}()|[]\\");
// console.log(safe); // "\.\*\+\?\^\$\{\}\(\)\|\[\]\\"

// ✅ Reuse flags and source
const re = /code/i;
const clone = new RegExp(re);
console.log(clone.source); // "code"
console.log(clone.flags);  // "i"


/*
=====================================================================
     🧱 PROTOTYPE METHODS        | ECMAScript Version   
=====================================================================
*/

console.log(Object.getOwnPropertyNames(RegExp.prototype));
/* OUTPUT:
[
  'constructor',
  'exec',
  'test',
  'toString',
  'compile',
  'dotAll',
  'flags',
  'global',
  'hasIndices',
  'ignoreCase',
  'multiline',
  'source',
  'sticky',
  'unicode',
  'lastIndex'
]
*/

// Examples of prototype properties:
const re1 = /learn/gi;
console.log(re1.source);     // "learn"
console.log(re1.flags);      // "gi"
console.log(re1.global);     // true
console.log(re1.ignoreCase); // true
console.log(re1.multiline);  // false
console.log(re1.unicode);    // false
console.log(re1.sticky);     // false
console.log(re1.dotAll);     // false
console.log(re1.lastIndex);  // 0


/*
=====================================================================
✅ CATEGORY SUMMARY
=====================================================================
| Category           | Count | Mutates? | Example Method              |
|--------------------|--------|-----------|-----------------------------|
| MUTABLE            | 1      | ✅ Yes    | lastIndex (stateful regex)  |
| IMMUTABLE          | 7+     | ❌ No     | test(), exec(), matchAll()  |
| STATIC             | 1+     | ❌ No     | RegExp(), (RegExp.escape)   |
| PROTOTYPE          | 10+    | ❌ No     | source, flags, test(), exec()|
|--------------------------------------------------------------|
| 🧮 TOTAL METHODS (Core + Modern) → ~20 (ES2025)
=====================================================================
*/


/*
=====================================================================
⚙️ QUICK FACTS ABOUT REGEXP
=====================================================================
1️⃣ Introduced in ES1 (1997)
2️⃣ Provides **pattern-based text searching & replacement**
3️⃣ Syntax:
     /pattern/flags  →  e.g., /Amit/i
4️⃣ Common Flags:
     g → global match
     i → ignore case
     m → multiline
     s → dotAll (ES2018)
     u → Unicode
     y → sticky
5️⃣ Regexes with `g` or `y` are **stateful** (mutate lastIndex)
6️⃣ Use String methods like match(), search(), replace(), split() with RegExp
7️⃣ ES2020 added matchAll()
=====================================================================
*/


/*
=====================================================================
🧠 EXAMPLES — REGEX FLAG DEMONSTRATION
=====================================================================

const str2 = "JavaScript\nIs\nAwesome";

// i → ignore case
console.log(/javascript/i.test(str2)); // true

// m → multiline
console.log(/^Is/m.test(str2)); // true

// s → dotAll (allows . to match newlines)
console.log(/Java.*Awesome/s.test(str2)); // true

// g → global (find all)
const pattern2 = /[A-Z]/g;
console.log(str2.match(pattern2)); // ['J', 'S', 'A']

// y → sticky (match from current index only)
const sticky = /Java/y;
console.log(sticky.test("JavaScript")); // true
console.log(sticky.test("Script"));     // false
=====================================================================
*/
