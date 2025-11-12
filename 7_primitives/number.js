
/*
=====================================================================
     🧩 IMMUTABLE METHODS       | ES Version   
=====================================================================
*/

const num = 123.4567;

console.log(num.toString()); // "123.4567"
console.log(num.toFixed(2)); // "123.46"
console.log(num.toPrecision(4)); // "123.5"
console.log(num.toExponential(2)); // "1.23e+2"
console.log((1234567.89).toLocaleString("en-IN")); // "12,34,567.89"
console.log((255).toString(16)); // "ff"
console.log((255).toString(2));  // "11111111"


/*
=====================================================================
     ⚙️ STATIC METHODS           | ES Version   
=====================================================================
*/

console.log(Number.parseInt("42px")); // 42
console.log(Number.parseFloat("3.14abc")); // 3.14
console.log(Number.isFinite(100));   // true
console.log(Number.isFinite("100")); // false
console.log(Number.isNaN(NaN));      // true
console.log(Number.isNaN("NaN"));    // false
console.log(Number.isInteger(5));    // true
console.log(Number.isInteger(5.5));  // false
console.log(Number.isSafeInteger(2 ** 53 - 1)); // true
console.log(Number.isSafeInteger(2 ** 53));     // false
console.log(Number("42")); // 42
console.log(Number(true)); // 1
console.log(Number.MIN_SAFE_INTEGER); // -9007199254740991
console.log(Number.MAX_SAFE_INTEGER); // 9007199254740991
console.log(Number.EPSILON);          // Smallest difference between floats
console.log(Number.POSITIVE_INFINITY); // Infinity
console.log(Number.NEGATIVE_INFINITY); // -Infinity
console.log(Number.NaN); // NaN


/*
=====================================================================
     🧱 PROTOTYPE METHODS        | ECMAScript Version   
=====================================================================
*/

console.log(Object.getOwnPropertyNames(Number.prototype));

/*
 CATEGORY SUMMARY
=====================================================================
| MUTABLE            | 0      | ❌ No     | (Numbers are immutable)     
| IMMUTABLE          | 7      | ❌ No     | toFixed(), toPrecision()    
| STATIC             | 12+    | ❌ No     | isFinite(), parseInt()      
| PROTOTYPE          | 7      | ❌ No     | toString(), valueOf()       
*/
