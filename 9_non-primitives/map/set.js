/*
=====================================================================
📘 JAVASCRIPT SET METHODS — EXAMPLES BY CATEGORY (ES6 → ES2025)
=====================================================================
💡 Categories:
1. MUTABLE METHODS       → Modify the Set directly
2. IMMUTABLE METHODS     → Return new value or info (don’t mutate original)
3. STATIC METHODS        → Called on Set constructor
4. PROTOTYPE METHODS     → Inherited from Set.prototype
=====================================================================
*/


/*
=====================================================================
     🔧 MUTABLE METHODS         | ES Version   
=====================================================================
*/

const set = new Set([1, 2, 3]);

// ES6 — Add new element
set.add(4);
console.log(set); // Set(4) {1, 2, 3, 4}

// ES6 — Remove specific element
set.delete(2);
console.log(set); // Set(3) {1, 3, 4}

// ES6 — Clear all elements
set.clear();
console.log(set); // Set(0) {}

// ✅ Note: add(), delete(), clear() → mutate the original Set


/*
=====================================================================
     🧩 IMMUTABLE METHODS       | ES Version   
=====================================================================
*/

const newSet = new Set([10, 20, 30, 40]);

// ES6 — Check if value exists
console.log(newSet.has(30)); // true

// ES6 — Get total number of elements
console.log(newSet.size); // 4

// ES6 — Iterate over elements
for (const value of newSet.values()) console.log(value); // 10,20,30,40

// ES6 — Iterate over [value, value] pairs (for compatibility with Map)
for (const entry of newSet.entries()) console.log(entry); // [10,10] etc.

// ES6 — Execute callback on each value
newSet.forEach(v => console.log("Value:", v));

// ES6 — Spread into array (non-mutating)
const arr = [...newSet];
console.log(arr); // [10, 20, 30, 40]

// ES2025 (Stage 3) — Immutable set methods proposal (future):
// set.union(), set.intersection(), set.difference(), set.symmetricDifference()
// Example (in upcoming spec):
// set1.union(set2) -> returns new Set with combined elements


/*
=====================================================================
     ⚙️ STATIC METHODS           | ES Version   
=====================================================================
// Currently, Set has **no static methods** like Array/Object.
// Set() itself is the constructor.
=====================================================================
*/

// Example: Creating sets in different ways
const s1 = new Set();                // Empty
const s2 = new Set([1, 2, 3]);       // From array
const s3 = new Set("amit");          // From string → unique chars
console.log(s3); // Set(4) { 'a', 'm', 'i', 't' }


/*
=====================================================================
     🧱 PROTOTYPE METHODS        | ECMAScript Version   
=====================================================================
*/

console.log(Object.getOwnPropertyNames(Set.prototype));
/* OUTPUT (Shortened)
[
  'constructor',
  'add',
  'clear',
  'delete',
  'entries',
  'forEach',
  'has',
  'keys',
  'values',
  'size'
]
*/

// Example:
const s = new Set(["A", "B", "C"]);
console.log(s.keys());   // SetIterator {"A","B","C"}
console.log(s.values()); // SetIterator {"A","B","C"}
console.log(s.entries()); // [ ["A","A"], ["B","B"], ["C","C"] ]


/*
=====================================================================
✅ CATEGORY SUMMARY
=====================================================================
| Category           | Count | Mutates? | Example Method             |
|--------------------|--------|-----------|----------------------------|
| MUTABLE            | 3      | ✅ Yes    | add(), delete(), clear()   |
| IMMUTABLE          | 6      | ❌ No     | has(), forEach(), values() |
| STATIC             | 0      | ❌ N/A    | (none)                     |
| PROTOTYPE          | 7+     | ❌ No     | entries(), keys(), size    |
|--------------------------------------------------------------|
| 🧮 TOTAL METHODS (Core + Modern) → ~16 (ES2025)
=====================================================================
*/


/*
=====================================================================
⚙️ QUICK FACTS ABOUT SET
=====================================================================
1️⃣ Introduced in ES6 (2015)
2️⃣ Stores only **unique** values (no duplicates)
3️⃣ Maintains **insertion order**
4️⃣ Values can be of **any type** (primitives, objects, etc.)
5️⃣ Provides fast lookup with `has()`
6️⃣ Not directly indexable (no arr[0] support)
7️⃣ Use spread `[...set]` to convert to array
8️⃣ WeakSet also exists (stores only objects, no size or iteration)
=====================================================================
*/


/*
=====================================================================
🧠 EXAMPLES COMPARING MUTABLE VS IMMUTABLE
=====================================================================

const s = new Set([1, 2, 3]);

// Mutable
s.add(4);    // modifies original
s.delete(2); // modifies original

// Immutable simulation (create copy)
const copy = new Set(s);
const union = new Set([...s, ...[5,6]]); // New Set (non-mutating)
console.log(union); // Set(5) {1,3,4,5,6}
=====================================================================
*/
