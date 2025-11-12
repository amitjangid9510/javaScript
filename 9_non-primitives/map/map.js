/*
=====================================================================
📘 JAVASCRIPT MAP METHODS — EXAMPLES BY CATEGORY (ES6 → ES2025)
=====================================================================
💡 Categories:
1. MUTABLE METHODS       → Modify the Map directly
2. IMMUTABLE METHODS     → Return new value or info (don’t mutate original)
3. STATIC METHODS        → (Called on Map constructor)
4. PROTOTYPE METHODS     → (Inherited from Map.prototype)
=====================================================================
*/


/*
=====================================================================
     🔧 MUTABLE METHODS         | ES Version   
=====================================================================
*/

const map = new Map();

// ES6 — Add or update a key-value pair
map.set("name", "Amit");
map.set("age", 25);
console.log(map); // Map(2) {"name" => "Amit", "age" => 25}

// ES6 — Delete a specific key
map.delete("age");
console.log(map); // Map(1) {"name" => "Amit"}

// ES6 — Clear all entries
map.clear();
console.log(map.size); // 0

// ✅ Note: set(), delete(), and clear() mutate the original Map.


/*
=====================================================================
     🧩 IMMUTABLE METHODS       | ES Version   
=====================================================================
*/

const userMap = new Map([
  ["name", "Amit"],
  ["age", 25],
  ["role", "Developer"]
]);

// ES6 — Get value for a key
console.log(userMap.get("role")); // "Developer"

// ES6 — Check if a key exists
console.log(userMap.has("name")); // true

// ES6 — Number of entries
console.log(userMap.size); // 3

// ES6 — Iterate over values
for (const val of userMap.values()) console.log(val); // "Amit", 25, "Developer"

// ES6 — Iterate over keys
for (const key of userMap.keys()) console.log(key); // "name", "age", "role"

// ES6 — Iterate over entries ([key, value])
for (const entry of userMap.entries()) console.log(entry); // ["name", "Amit"], ...

// ES6 — Execute callback for each element
userMap.forEach((value, key) => console.log(key, "=>", value));

// ES6 — Convert Map to array (non-mutating)
const mapToArray = [...userMap];
console.log(mapToArray); // [["name","Amit"],["age",25],["role","Developer"]]

// ES6 — Spread into object (non-mutating)
const mapToObj = Object.fromEntries(userMap);
console.log(mapToObj); // { name: "Amit", age: 25, role: "Developer" }

// ES2025 (Proposal Stage 3) — Immutable operations like map.filter(), map.mapValues(), map.merge()
// (Not yet available in current JS engines)


/*
=====================================================================
     ⚙️ STATIC METHODS           | ES Version   
=====================================================================
// Currently, Map has **no static methods** like Array or Object.
// Only the Map() constructor is used to create new maps.
=====================================================================
*/

// Example — Creating maps
const m1 = new Map(); // Empty
const m2 = new Map([["a", 1], ["b", 2]]);
console.log(m2); // Map(2) {"a" => 1, "b" => 2}


/*
=====================================================================
     🧱 PROTOTYPE METHODS        | ECMAScript Version   
=====================================================================
*/

console.log(Object.getOwnPropertyNames(Map.prototype));
/* OUTPUT (Shortened)
[
  'constructor',
  'clear',
  'delete',
  'entries',
  'forEach',
  'get',
  'has',
  'keys',
  'set',
  'values',
  'size'
]
*/

// Example:
const m = new Map([
  ["lang", "JavaScript"],
  ["level", "Advanced"]
]);

console.log(m.get("lang")); // "JavaScript"
console.log(m.has("level")); // true
console.log(m.keys());       // MapIterator {"lang","level"}
console.log(m.values());     // MapIterator {"JavaScript","Advanced"}
console.log(m.entries());    // MapIterator {["lang","JavaScript"],["level","Advanced"]}


/*
=====================================================================
✅ CATEGORY SUMMARY
=====================================================================
| Category           | Count | Mutates? | Example Method             |
|--------------------|--------|-----------|----------------------------|
| MUTABLE            | 3      | ✅ Yes    | set(), delete(), clear()   |
| IMMUTABLE          | 7      | ❌ No     | get(), has(), forEach()    |
| STATIC             | 0      | ❌ N/A    | (none)                     |
| PROTOTYPE          | 8+     | ❌ No     | entries(), keys(), values()|
|--------------------------------------------------------------|
| 🧮 TOTAL METHODS (Core + Modern) → ~18 (ES2025)
=====================================================================
*/


/*
=====================================================================
⚙️ QUICK FACTS ABOUT MAP
=====================================================================
1️⃣ Introduced in ES6 (2015)
2️⃣ Stores **key-value pairs** where keys can be **any type** (objects, functions, etc.)
3️⃣ Maintains **insertion order**
4️⃣ Keys are compared by **SameValueZero** (like ===, but NaN is equal to NaN)
5️⃣ Provides **faster lookup** than objects for large data
6️⃣ Allows easy conversion:
   - Object → Map: `new Map(Object.entries(obj))`
   - Map → Object: `Object.fromEntries(map)`
7️⃣ WeakMap also exists (only object keys, no size or iteration)
=====================================================================
*/


/*
=====================================================================
🧠 EXAMPLES COMPARING MUTABLE VS IMMUTABLE
=====================================================================

const m = new Map([["a", 1], ["b", 2]]);

// Mutable
m.set("c", 3);   // modifies original
m.delete("a");   // modifies original

// Immutable simulation
const copy = new Map(m);
const merged = new Map([...m, ["d", 4]]); // new Map, original unchanged
console.log(merged); // Map(3) {"b" => 2, "c" => 3, "d" => 4}
=====================================================================
*/
