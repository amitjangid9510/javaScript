// =============================================
// 5️⃣ TYPE CONVERSION SUMMARY TABLE (Quick View)
// =============================================

/*
| VALUE        | String()       | Number()  | Boolean() |
|---------------|---------------|-----------|------------|
| "123"         | "123"         | 123       | true       |
| ""            | ""            | 0         | false      |
| "abc"         | "abc"         | NaN       | true       |
| 0             | "0"           | 0         | false      |
| 1             | "1"           | 1         | true       |
| true          | "true"        | 1         | true       |
| false         | "false"       | 0         | false      |
| null          | "null"        | 0         | false      |
| undefined     | "undefined"   | NaN       | false      |
| []            | ""            | 0         | true       |
| [10]          | "10"          | 10        | true       |
| [1,2]         | "1,2"         | NaN       | true       |
| {}            | "[object Object]" | NaN   | true       |
| Symbol()      | "Symbol(id)"  | ❌ Error  | true       |
| 0n (BigInt)   | "0"           | 0         | false      |
*/


// =============================================
// KEY POINTS
// =============================================
// ✅ Explicit conversions → String(), Number(), Boolean(), JSON.stringify()
// ✅ Implicit → JS auto-converts based on context (+, -, ==, ||, &&)

// =============================================
// 1️⃣ EXPLICIT CONVERSIONS
// =============================================

// ---------- STRING CONVERSIONS ----------
const str = "string";
const num = 123;
const bool = true;
const nullVal = null;
const undefinedVal = undefined;
const obj = { name: "Amit" };
const arr = [1, 2, 3];

console.log("Number → String:", String(num), "|", typeof String(num));
console.log("Boolean → String:", String(bool), "|", typeof String(bool));
console.log("Null → String:", String(nullVal), "|", typeof String(nullVal));
console.log("Undefined → String:", String(undefinedVal), "|", typeof String(undefinedVal));
console.log("Object → String:", String(obj), "|", typeof String(obj));
console.log("Array → String:", String(arr), "|", typeof String(arr)); // "1,2,3"

// String() vs toString()
console.log(String(null)); // "null"
console.log(String(undefined)); // "undefined"
// console.log(null.toString()); ❌ TypeError
// console.log(undefined.toString()); ❌ TypeError


// ---------- NUMBER CONVERSIONS ----------
const strNum = "456";
const strText = "Hello";
const boolTrue = true;
const boolFalse = false;

console.log("String '456' → Number:", Number(strNum)); // 456
console.log("String 'Hello' → Number:", Number(strText)); // NaN
console.log("Boolean true → Number:", Number(boolTrue)); // 1
console.log("Boolean false → Number:", Number(boolFalse)); // 0
console.log("[] → Number:", Number([])); // 0
console.log("[10] → Number:", Number([10])); // 10
console.log("[1,2] → Number:", Number([1, 2])); // NaN
console.log("{} → Number:", Number({})); // NaN
console.log("{a:1} → Number:", Number({ a: 1 })); // NaN


// ---------- BOOLEAN CONVERSIONS ----------
console.log("\n--- Boolean Conversions ---");
console.log("Boolean(0):", Boolean(0));
console.log("Boolean(1):", Boolean(1));
console.log("Boolean(''):", Boolean(""));
console.log("Boolean('hello'):", Boolean("hello"));
console.log("Boolean(null):", Boolean(null));
console.log("Boolean(undefined):", Boolean(undefined));
console.log("Boolean([]):", Boolean([]));
console.log("Boolean({}):", Boolean({}));
console.log("Boolean(NaN):", Boolean(NaN));
console.log("Boolean(Infinity):", Boolean(Infinity));

// Truthy vs Falsy
const falsyValues = [false, 0, -0, 0n, "", null, undefined, NaN];

const truthyValues = [true, 1, -1, "0", "false", [], {}, function(){}, Infinity, Symbol()];

// ---------- JSON CONVERSIONS ----------
const jsonObj = { name: "Amit", age: 25 };
const jsonStr = JSON.stringify(jsonObj);
console.log("Object → JSON String:", jsonStr);
console.log("JSON String → Object:", JSON.parse(jsonStr));


// parseInt / parseFloat
console.log("parseInt('123px'):", parseInt("123px")); // 123
console.log("parseFloat('12.34em'):", parseFloat("12.34em")); // 12.34

// Unary + (shortcut for Number())
console.log("+true =", +true); // 1
console.log("+'123' =", +"123"); // 123
console.log("+null =", +null); // 0
console.log("+undefined =", +undefined); // NaN

// JSON Edge Cases
console.log(JSON.stringify({ key: undefined })); // {}




// =============================================
// 2️⃣ IMPLICIT (TYPE COERCION)
// =============================================

// ---------- Arithmetic + String Coercion ----------
console.log("\n--- Implicit Type Coercion ---");
console.log("'5' + 2 =", "5" + 2);   // "52" (string concat)
console.log("'5' - 2 =", "5" - 2);   // 3   (string → number)
console.log("'5' * '2' =", "5" * "2"); // 10
console.log("5 + true =", 5 + true);   // 6 (true → 1)
console.log("5 + false =", 5 + false); // 5
console.log("5 + null =", 5 + null);   // 5
console.log("5 + undefined =", 5 + undefined); // NaN
console.log("true + true =", true + true); // 2
console.log("true + false =", true + false); // 1

// ---------- Logical Operators & Coercion ----------
console.log("0 || 'Hello' →", 0 || "Hello"); // "Hello" (returns truthy)
console.log("'Amit' && 25 →", "Amit" && 25); // 25 (returns last truthy)
console.log("0 && 'JS' →", 0 && "JS"); // 0 (first falsy)

// ---------- Equality Coercion (==) ----------
console.log("\n--- Loose Equality (==) ---");
console.log("0 == false:", 0 == false); // true
console.log("'' == false:", '' == false); // true
console.log("null == undefined:", null == undefined); // true
console.log("[] == false:", [] == false); // true
console.log("[0] == 0:", [0] == 0); // true
console.log("[] == ![]:", [] == ![]); // true 🤯

// Strict equality === (no coercion)
console.log("0 === false:", 0 === false); // false
console.log("null === undefined:", null === undefined); // false

// =============================================
// 3️⃣ SPECIAL CASES
// =============================================

// ---------- NaN ----------
console.log("\n--- NaN Behavior ---");
console.log("NaN == NaN:", NaN == NaN); // false
console.log("isNaN('Hello'):", isNaN("Hello")); // true
console.log("Number.isNaN('Hello'):", Number.isNaN("Hello")); // false

// ---------- BigInt ----------
console.log("BigInt(10) + 10n:", BigInt(10) + 10n); // 20n
// console.log(10 + 10n); ❌ TypeError (must match types)

// ---------- Symbol ----------
const sym = Symbol("id");
console.log("String(sym):", String(sym)); // "Symbol(id)"
// console.log(sym + ""); ❌ TypeError
console.log("Boolean(sym):", Boolean(sym)); // true

// ---------- null & undefined ----------
console.log("Number(null):", Number(null)); // 0
console.log("Number(undefined):", Number(undefined)); // NaN
console.log("String(undefined):", String(undefined)); // "undefined"
console.log("Boolean(null):", Boolean(null)); // false


// =============================================
// 4️⃣ UNARY OPERATORS (implicit conversions)
// =============================================
console.log("\n--- Unary Operators ---");
console.log("+true =", +true);       // 1
console.log("-'5' =", -"5");         // -5
console.log("~5 =", ~5);             // -6 (bitwise NOT)
console.log("!!'JS' =", !!"JS");     // true (Boolean shortcut)
console.log("!!0 =", !!0);           // false





