/*
=====================================================================
📘 JAVASCRIPT WEAKSET METHODS — EXAMPLES BY CATEGORY (ES6 → ES2025)
=====================================================================
💡 Categories:
1. MUTABLE METHODS       → Modify the WeakSet directly
2. IMMUTABLE METHODS     → Return value or info (don’t mutate)
3. STATIC METHODS        → (Called on WeakSet constructor)
4. PROTOTYPE METHODS     → (Inherited from WeakSet.prototype)
=====================================================================
*/


/*
=====================================================================
     🔧 MUTABLE METHODS         | ES Version   
=====================================================================
*/

const weakSet = new WeakSet();

const obj1 = { name: "Amit" };
const obj2 = { role: "Developer" };
const obj3 = { active: true };

// ES6 — Add new object
weakSet.add(obj1);
weakSet.add(obj2);

// ES6 — Delete an object
weakSet.delete(obj1);

// ES6 — Mutating example
console.log(weakSet.has(obj1)); // false (deleted)
console.log(weakSet.has(obj2)); // true

// ✅ Note: add() and delete() mutate the WeakSet directly.
// ⚠️ WeakSets only accept **objects** — not primitives.
// weakSet.add(123); ❌ TypeError


/*
=====================================================================
     🧩 IMMUTABLE METHODS       | ES Version   
=====================================================================
*/

// ES6 — Check if an object exists in WeakSet
console.log(weakSet.has(obj2)); // true

// ⚠️ WeakSets are NOT iterable
// ❌ No forEach(), keys(), values(), entries(), or size
// ❌ No way to inspect contents

// ✅ Garbage-collected automatically when objects are dereferenced
let tempObj = { key: "temporary" };
weakSet.add(tempObj);
tempObj = null; // → entry is removed automatically by GC


/*
=====================================================================
     ⚙️ STATIC METHODS           | ES Version   
=====================================================================
// WeakSet has **no static methods**.
// WeakSet() itself is the constructor.
=====================================================================
*/

// Example — Creating WeakSet from array of objects
const o1 = {}, o2 = {};
const ws = new WeakSet([o1, o2]);
console.log(ws.has(o1)); // true


/*
=====================================================================
     🧱 PROTOTYPE METHODS        | ECMAScript Version   
=====================================================================
*/

console.log(Object.getOwnPropertyNames(WeakSet.prototype));
/* OUTPUT:
[
  'constructor',
  'add',
  'delete',
  'has'
]
*/

// Example:
const wset = new WeakSet();
const user = {};
wset.add(user);
console.log(wset.has(user)); // true
wset.delete(user);
console.log(wset.has(user)); // false


/*
=====================================================================
✅ CATEGORY SUMMARY
=====================================================================
| Category           | Count | Mutates? | Example Method             |
|--------------------|--------|-----------|----------------------------|
| MUTABLE            | 2      | ✅ Yes    | add(), delete()            |
| IMMUTABLE          | 1      | ❌ No     | has()                      |
| STATIC             | 0      | ❌ N/A    | (none)                     |
| PROTOTYPE          | 3      | ❌ No     | add(), delete(), has()     |
|--------------------------------------------------------------|
| 🧮 TOTAL METHODS (Core + Modern) → 3 (ES2025)
=====================================================================
*/


/*
=====================================================================
⚙️ QUICK FACTS ABOUT WEAKSET
=====================================================================
1️⃣ Introduced in ES6 (2015)
2️⃣ Stores only **objects** (no primitives)
3️⃣ Automatically **garbage-collected**
4️⃣ **Not iterable** (no forEach(), size, keys, or values)
5️⃣ Used for:
   - Tracking objects without preventing GC
   - Managing “private” object membership
6️⃣ Ideal for DOM node references, caching, and weak associations
=====================================================================
*/


/*
=====================================================================
🧠 EXAMPLES — COMPARING SET vs WEAKSET
=====================================================================

const set = new Set();
const weak = new WeakSet();

let obj = { id: 101 };

set.add(obj);  // Object stays in memory
weak.add(obj); // Object can be garbage-collected

obj = null; // remove reference

// Set: still holds data → memory not freed
// WeakSet: entry automatically cleared by GC
=====================================================================
*/
