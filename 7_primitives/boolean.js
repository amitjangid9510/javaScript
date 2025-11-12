/*
=====================================================================
     🧩 IMMUTABLE METHODS       | ES Version   
=====================================================================
*/

const bool = true;

console.log(bool.toString()); // "true"
console.log(bool.valueOf());  // true
console.log(!bool);  // false
console.log(Boolean(0)); // false
console.log(Boolean("hello")); // true

/*
=====================================================================
     ⚙️ STATIC METHODS           | ES Version   
=====================================================================
*/

console.log(Boolean(1));         // true
console.log(Boolean(0));         // false
console.log(Boolean("Amit"));    // true
console.log(Boolean(""));        // false
console.log(Boolean(null));      // false
console.log(Boolean(undefined)); // false
console.log(Boolean(NaN));       // false

const bObj = new Boolean(false);
console.log(typeof bObj); // "object"
console.log(bObj.valueOf()); // false

/*
=====================================================================
     🧱 PROTOTYPE METHODS        | ECMAScript Version   
=====================================================================
*/

console.log(Object.getOwnPropertyNames(Boolean.prototype));

const test = new Boolean(true);
console.log(test.toString()); // "true"
console.log(test.valueOf());  // true

/*
 CATEGORY SUMMARY
=====================================================================
| Category           | Count | Mutates? | Example Method            |
|--------------------|--------|-----------|---------------------------
| MUTABLE            | 0      | ❌ No     | (Booleans are immutable)  
| IMMUTABLE          | 2      | ❌ No     | toString(), valueOf()     
| STATIC             | 1      | ❌ No     | Boolean()                 
| PROTOTYPE          | 2      | ❌ No     | toString(), valueOf()     
*/
