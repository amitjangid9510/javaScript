/*
=====================================================================
     🧩 IMMUTABLE METHODS       | ES Version   
=====================================================================
*/

const big1 = 1234567890123456789012345678901234567890n;
const big2 = 98765432109876543210n;

console.log(big1 + big2); // Addition
console.log(big1 - big2); // Subtraction
console.log(big1 * big2); // Multiplication
console.log(big1 / 10n);  // Division (integer only)
console.log(big1 % 7n);   // Modulus
console.log(big1 ** 2n);  // Exponentiation

// ✅ Comparison operations
console.log(big1 > big2);   // true or false
console.log(big1 === big2); // strict equality

// ✅ Bitwise operations
console.log(5n & 3n);  // AND  -> 1n
console.log(5n | 2n);  // OR   -> 7n
console.log(5n ^ 1n);  // XOR  -> 4n
console.log(~5n);      // NOT  -> -6n
console.log(5n << 2n); // Left shift  -> 20n
console.log(20n >> 2n);// Right shift -> 5n

// ✅ Conversion
console.log(big1.toString());  // Converts BigInt to string
console.log(big1.toString(16)); // Hexadecimal string
console.log(big1.toString(2));  // Binary string

console.log(big1.valueOf());   // Returns primitive BigInt
console.log(1234567890123456789n.toLocaleString("en-IN")); // "1,234,567,890,123,456,789"
console.log(`BigInt value is ${big1}`);


/*
=====================================================================
     ⚙️ STATIC METHODS           | ES Version   
=====================================================================
*/

console.log(BigInt(123)); // 123n
console.log(BigInt("9007199254740993")); // 9007199254740993n

const maxSafe = BigInt(Number.MAX_SAFE_INTEGER);
console.log(maxSafe + 2n); // 9007199254740993n
console.log(BigInt(parseInt("1234"))); // 1234n


/*
=====================================================================
     🧱 PROTOTYPE METHODS        | ECMAScript Version   
=====================================================================
*/

console.log(Object.getOwnPropertyNames(BigInt.prototype));


// Example:
const val = 10000000000000000000000n;
console.log(val.toString());       // "10000000000000000000000"
console.log(val.toLocaleString()); // "10,000,000,000,000,000,000,000"
console.log(val.valueOf());        // 10000000000000000000000n


/*
 CATEGORY SUMMARY
=====================================================================
| Category           | Count | Mutates? | Example Method              |
|--------------------|--------|-----------|-----------------------------|
| MUTABLE            | 0      | ❌ No     | (BigInts are immutable)     |
| IMMUTABLE          | 7+     | ❌ No     | toString(), valueOf()       |
| STATIC             | 1      | ❌ No     | BigInt(value)               |
| PROTOTYPE          | 3      | ❌ No     | toString(), valueOf()       |
*/


/*
=====================================================================
⚙️ BIGINT QUICK FACTS
=====================================================================
1️⃣ Introduced in ES2020 to handle integers larger than 2⁵³ - 1
2️⃣ Created by appending 'n' to integer literals (e.g., 123n)
3️⃣ Cannot mix BigInt and Number in arithmetic operations directly
   Example: 10n + 1 ❌ TypeError
4️⃣ Use explicit conversion when needed:
   - Number(10n) ✅
   - BigInt(10) ✅
=====================================================================
*/
