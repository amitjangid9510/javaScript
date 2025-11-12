
/*
=====================================================================
     🧩 IMMUTABLE METHODS       | ES Version   
=====================================================================
*/

const sym1 = Symbol("id");
const sym2 = Symbol("id");

console.log(sym1 === sym2); // false — every Symbol is unique
console.log(sym1.description); // "id"
console.log(sym1.toString()); // "Symbol(id)"
console.log(sym1.valueOf()); // Symbol(id)

const user = {
  [sym1]: 101,
  name: "Amit"
};
console.log(user[sym1]); // 101
console.log(Object.keys(user)); // ['name']
console.log(Object.getOwnPropertySymbols(user)); // [Symbol(id)]

/*
=====================================================================
     ⚙️ STATIC METHODS           | ES Version   
=====================================================================
*/

const s1 = Symbol("token");

const globalSym1 = Symbol.for("shared");
const globalSym2 = Symbol.for("shared");
console.log(globalSym1 === globalSym2); // true

console.log(Symbol.keyFor(globalSym1)); // "shared"

console.log(Object.getOwnPropertyNames(Symbol));

// Example of well-known symbols
const obj = {
  [Symbol.toStringTag]: "CustomObject"
};
console.log(obj.toString()); // "[object CustomObject]"

const iterableObj = {
  [Symbol.iterator]: function* () {
    yield 1; yield 2; yield 3;
  }
};
for (const v of iterableObj) console.log(v); // 1, 2, 3


/*
=====================================================================
     🧱 PROTOTYPE METHODS        | ECMAScript Version   
=====================================================================
*/

console.log(Object.getOwnPropertyNames(Symbol.prototype));

const s = Symbol("Amit");
console.log(s.toString());   // "Symbol(Amit)"
console.log(s.valueOf());    // Symbol(Amit)
console.log(s.description);  // "Amit"


/*
CATEGORY SUMMARY
=====================================================================
| Category           | Count | Mutates? | Example Method              |
|--------------------|--------|-----------|-----------------------------
| MUTABLE            | 0      | ❌ No     | (Symbols are immutable)     
| IMMUTABLE          | 4      | ❌ No     | toString(), valueOf()       
| STATIC             | 2+     | ❌ No     | Symbol.for(), Symbol.keyFor() 
| PROTOTYPE          | 3+     | ❌ No     | toString(), description     
*/


/*
=====================================================================
⚙️ WELL-KNOWN SYMBOLS (BUILT-IN METAPROPERTIES)
=====================================================================
These are predefined Symbol constants used by JavaScript internally.
You can use them for customizing object behavior.

| Symbol Name              | Purpose                                | ES Version |
|---------------------------|----------------------------------------|-------------|
| Symbol.iterator           | Enables iteration (for...of)           | ES6 (2015)  |
| Symbol.asyncIterator      | Async iteration (for await...of)       | ES2018      |
| Symbol.match              | Used by String.match()                 | ES6 (2015)  |
| Symbol.matchAll           | Used by String.matchAll()              | ES2020      |
| Symbol.replace            | Used by String.replace()               | ES6 (2015)  |
| Symbol.search             | Used by String.search()                | ES6 (2015)  |
| Symbol.split              | Used by String.split()                 | ES6 (2015)  |
| Symbol.hasInstance        | Custom instanceof behavior             | ES6 (2015)  |
| Symbol.isConcatSpreadable | Controls Array.concat() behavior       | ES6 (2015)  |
| Symbol.species            | Controls derived object constructor    | ES6 (2015)  |
| Symbol.toPrimitive        | Custom conversion to primitive         | ES6 (2015)  |
| Symbol.toStringTag        | Customizes Object.prototype.toString() | ES6 (2015)  |
| Symbol.unscopables        | Controls variable scoping in `with`    | ES6 (2015)  |
=====================================================================
*/


/*
=====================================================================
⚙️ QUICK FACTS ABOUT SYMBOL
=====================================================================
1️⃣ Introduced in ES6 (2015)
2️⃣ Symbols are always unique — even if they have the same description
3️⃣ Used as object property keys for hidden or private properties
4️⃣ Can be global (Symbol.for / Symbol.keyFor) or local (Symbol())
5️⃣ Used internally by JavaScript via well-known symbols
=====================================================================
*/
