/*
=====================================================================
📘 JAVASCRIPT WEAKMAP METHODS — EXAMPLES BY CATEGORY (ES6 → ES2025)
=====================================================================
💡 Categories:
1. MUTABLE METHODS       → Modify the WeakMap directly
2. IMMUTABLE METHODS     → Return value or info (don’t mutate)
3. STATIC METHODS        → (Called on WeakMap constructor)
4. PROTOTYPE METHODS     → (Inherited from WeakMap.prototype)
=====================================================================
*/


/*
=====================================================================
     🔧 MUTABLE METHODS         | ES Version   
=====================================================================
*/

const weakMap = new WeakMap();

const obj1 = { name: "Amit" };
const obj2 = { role: "Developer" };

// ES6 — Add or update an entry (object keys only)
weakMap.set(obj1, "First Entry");
weakMap.set(obj2, "Second Entry");

// ES6 — Delete a specific key
weakMap.delete(obj1);

// ES6 — Mutating example
console.log(weakMap.has(obj1)); // false (deleted)
console.log(weakMap.has(obj2)); // true

// ✅ Note: set() and delete() mutate the WeakMap
// ⚠️ Keys must be **objects only**, not primitives.
// weakMap.set("key", "value"); // ❌ TypeError


/*
=====================================================================
     🧩 IMMUTABLE METHODS       | ES Version   
=====================================================================
*/

// ES6 — Check if a key exists
console.log(weakMap.has(obj2)); // true

// ES6 — Retrieve value for a key
console.log(weakMap.get(obj2)); // "Second Entry"

// ES6 — Returns undefined for missing key
console.log(weakMap.get({ new: "object" })); // undefined

// ⚠️ WeakMaps are NOT iterable — no forEach(), keys(), or values()
// ⚠️ WeakMaps do NOT have size property — length is unknown
// because keys are garbage-collected automatically


/*
=====================================================================
     ⚙️ STATIC METHODS           | ES Version   
=====================================================================
// WeakMap currently has **no static methods**.
// WeakMap() itself is the constructor.
=====================================================================
*/

// Example — Creating from array of pairs (keys must be objects)
const o1 = {}, o2 = {};
const wm = new WeakMap([
  [o1, "Object1"],
  [o2, "Object2"]
]);
console.log(wm.get(o2)); // "Object2"


/*
=====================================================================
     🧱 PROTOTYPE METHODS        | ECMAScript Version   
=====================================================================
*/

console.log(Object.getOwnPropertyNames(WeakMap.prototype));
/* OUTPUT:
[
  'constructor',
  'delete',
  'get',
  'has',
  'set'
]
*/

// Example:
const w = new WeakMap();
const key = {};
w.set(key, "data");
console.log(w.has(key)); // true
console.log(w.get(key)); // "data"
w.delete(key);
console.log(w.has(key)); // false


/*
=====================================================================
✅ CATEGORY SUMMARY
=====================================================================
| Category           | Count | Mutates? | Example Method             |
|--------------------|--------|-----------|----------------------------|
| MUTABLE            | 2      | ✅ Yes    | set(), delete()            |
| IMMUTABLE          | 2      | ❌ No     | get(), has()               |
| STATIC             | 0      | ❌ N/A    | (none)                     |
| PROTOTYPE          | 5      | ❌ No     | get(), set(), has(), delete|
|--------------------------------------------------------------|
| 🧮 TOTAL METHODS (Core + Modern) → 5 (ES2025)
=====================================================================
*/


/*
=====================================================================
⚙️ QUICK FACTS ABOUT WEAKMAP
=====================================================================
1️⃣ Introduced in ES6 (2015)
2️⃣ Keys **must be objects** (no primitives allowed)
3️⃣ **Not iterable** — no forEach(), keys(), or values()
4️⃣ Automatically **garbage-collected** when keys are dereferenced
5️⃣ **Use cases:** private data, caching, DOM element metadata
6️⃣ Similar to Map, but optimized for memory-safe ephemeral storage
=====================================================================
*/


/*
=====================================================================
🧠 EXAMPLES — COMPARING MAP vs WEAKMAP
=====================================================================

const map = new Map();
const weak = new WeakMap();

let obj = { id: 101 };

map.set(obj, "Persistent");    // Object stays in memory
weak.set(obj, "Temporary");    // Object can be GC’d if dereferenced

obj = null; // remove reference

// Map: still retains data → memory not freed
// WeakMap: entry automatically cleared (garbage collected)
=====================================================================
*/
