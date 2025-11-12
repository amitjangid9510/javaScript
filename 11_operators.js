// Arithmetic Operators (7) +  -  *  /  %  **  ++  --
// Assignment Operators (12)=  +=  -=  *=  /=  %=  **=  <<=  >>=  >>>=  &=  |=  ^=
// Comparison Operators (8)==  ===  !=  !==  >  <  >=  <=
// Logical Operators (3)&&  ||  !
// Bitwise Operators (7)&  |  ^  ~  <<  >>  >>>
// String Operators (2)+   +=
// Type Operators (4)typeof   instanceof   delete   in
// Spread / Rest Operators (2)...
// Conditional (Ternary) Operator (1)condition ? trueVal : falseVal
// Nullish Coalescing Operator (1)??
// Optional Chaining Operator (1)?.
// Comma Operator (1),


console.log("===== 🧮 Arithmetic Operators =====");
let a = 10, b = 3;
console.log(`a = ${a}, b = ${b}`);
console.log("a + b =", a + b);   // 13
console.log("a - b =", a - b);   // 7
console.log("a * b =", a * b);   // 30
console.log("a / b =", a / b);   // 3.333...
console.log("a % b =", a % b);   // 1 (remainder)
console.log("a ** b =", a ** b); // 1000 (exponentiation)
console.log("++a =", ++a);       // 11 (pre-increment)
console.log("b++ =", b++);       // 3 (then b becomes 4)
console.log("--a =", --a);       // 10 (pre-decrement)
console.log("b-- =", b--);       // 4 (then b becomes 3)

console.log("\n===== 📝 Assignment Operators =====");
let c = 5;
console.log("Initial c =", c);
c += 3; console.log("c += 3 →", c);
c -= 2; console.log("c -= 2 →", c);
c *= 2; console.log("c *= 2 →", c);
c /= 4; console.log("c /= 4 →", c);
c %= 3; console.log("c %= 3 →", c);
c **= 2; console.log("c **= 2 →", c); // exponent assignment

// Note: const cannot be reassigned
const bb = 5;
// bb -= 2; // ❌ TypeError

console.log("\n===== ⚖️ Comparison Operators =====");
a = 10; b = 3;
console.log("a == '10':", a == '10');   // true (loose equality, type coercion)
console.log("a === '10':", a === '10'); // false (strict equality)
console.log("a != '10':", a != '10');   // false
console.log("a !== '10':", a !== '10'); // true
console.log("a > b:", a > b);           // true
console.log("a < b:", a < b);           // false
console.log("a >= 10:", a >= 10);       // true
console.log("a <= 9:", a <= 9);         // false

console.log("\n===== 💡 Logical Operators =====");
const x = true, y = false;
console.log("x && y:", x && y); // false
console.log("x || y:", x || y); // true
console.log("!x:", !x);         // false

// Short-circuit examples
console.log("true || 'JS':", true || "JS");   // true (stops at first truthy)
console.log("false || 'JS':", false || "JS"); // "JS"
console.log("true && 'JS':", true && "JS");   // "JS"
console.log("false && 'JS':", false && "JS"); // false

console.log("\n===== ❓ Ternary Operator =====");
const age = 18;
const canVote = age >= 18 ? "Yes" : "No";
console.log(`Age: ${age}, Can vote? ${canVote}`);

console.log("\n===== 🧱 Bitwise Operators =====");
let p = 5, q = 3; // 5 = 101, 3 = 011
console.log("p & q:", p & q);   // 1 (AND)
console.log("p | q:", p | q);   // 7 (OR)
console.log("p ^ q:", p ^ q);   // 6 (XOR)
console.log("~p:", ~p);         // -6 (NOT)
console.log("p << 1:", p << 1); // 10 (Left shift)
console.log("p >> 1:", p >> 1); // 2  (Right shift)
console.log("-5 >>> 1:", -5 >>> 1); // unsigned right shift

console.log("\n===== 🔤 String Operators =====");
let str1 = "Hello", str2 = "World";
console.log("Concatenation:", str1 + " " + str2);
console.log("With +=:", (str1 += " JS"));
console.log("Template Literal:", `${str2} Rocks!`);

console.log("\n===== 🧾 Type Operators =====");
let num = 123;
console.log("typeof num:", typeof num);
console.log("typeof 'Amit':", typeof "Amit");
console.log("typeof null:", typeof null); // "object" (quirk)
console.log("instanceof check:", [] instanceof Array); // true

console.log("\n===== 🧩 Spread / Rest Operators =====");
let arr1 = [1, 2, 3];
let arr2 = [4, 5];
let combined = [...arr1, ...arr2];
console.log("Spread:", combined); // [1,2,3,4,5]

function total(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}
console.log("Rest:", total(1, 2, 3, 4)); // 10

console.log("\n===== 🔄 Nullish Coalescing (??) =====");
let user = null;
console.log(user ?? "Guest"); // "Guest" (only triggers if null/undefined)
console.log(false ?? "Fallback"); // false (not nullish)

console.log("\n===== 🧠 Optional Chaining (?.) =====");
let person = { name: "Amit", address: { city: "Surat" } };
console.log(person?.address?.city); // "Surat"
console.log(person?.contact?.phone); // undefined (no error)

