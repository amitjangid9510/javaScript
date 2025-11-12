
// Type: Non-Primitive
// Functions are first-class objects in JS — can be stored, passed, and returned.
function sayHello() {
  console.log("Hello!");
}
sayHello(); // "Hello!"

// 🔹 2. Function Declaration
function add(a, b) {
  return a + b;
}
console.log(add(2, 3)); // 5

// 🔹 3. Function Expression
const multiply = function (a, b) {
  return a * b;
};
console.log(multiply(2, 3)); // 6

// 🔹 4. Arrow Function
const divide = (a, b) => a / b;
console.log(divide(10, 2)); // 5

// Single-line return shorthand
const square = x => x * x;
console.log(square(4)); // 16

// 🔹 5. Function with Default Parameters
function greet(name = "Guest") {
  return `Hello, ${name}!`;
}
console.log(greet()); // "Hello, Guest!"

// 🔹 6. Rest Parameters
function sum(...nums) {
  return nums.reduce((acc, n) => acc + n, 0);
}
console.log(sum(1, 2, 3, 4)); // 10

// 🔹 7. Arguments Object
function printArgs() {
  console.log(arguments);
}
printArgs(1, 2, 3); // [Arguments] { '0': 1, '1': 2, '2': 3 }

// 🔹 8. Function as Value
const operations = [add, multiply, divide];
console.log(operations[0](10, 20)); // 30

// 🔹 9. Function Returning Function
function outer(x) {
  return function inner(y) {
    return x + y;
  };
}
console.log(outer(10)(5)); // 15

// 🔹 10. Higher-Order Function
function applyOperation(a, b, fn) {
  return fn(a, b);
}
console.log(applyOperation(5, 2, multiply)); // 10

// 🔹 11. Immediately Invoked Function Expression (IIFE)
(function () {
  console.log("IIFE executed!");
})(); // runs instantly

// 🔹 12. Anonymous Function
setTimeout(function () {
  console.log("This is an anonymous function.");
}, 100);

// 🔹 13. Named Function Expression
const factorial = function fact(n) {
  return n === 0 ? 1 : n * fact(n - 1);
};
console.log(factorial(5)); // 120

// 🔹 14. Hoisting
console.log(hoisted()); // Works because declared function is hoisted
function hoisted() {
  return "Hoisted!";
}
// console.log(notHoisted()); // ❌ ReferenceError
const notHoisted = () => "Not Hoisted";

// 🔹 15. this Keyword (in Regular Function)
const user = {
  name: "Amit",
  showThis() {
    console.log(this.name);
  },
};
user.showThis(); // "Amit"

// 🔹 16. this Keyword (in Arrow Function)
const user2 = {
  name: "Amit",
  showThis: () => {
    console.log(this.name); // ❌ `this` refers to outer scope, not object
  },
};
user2.showThis(); // undefined

// 🔹 17. call(), apply(), bind()
function intro(city, country) {
  console.log(`${this.name} from ${city}, ${country}`);
}
const person = { name: "Amit" };

intro.call(person, "Surat", "India");   // call → normal args
intro.apply(person, ["Surat", "India"]); // apply → array args
const bound = intro.bind(person, "Surat", "India");
bound(); // bind → returns new function

// 🔹 18. Arrow vs Normal Function
const normalFn = {
  val: 100,
  getValue: function () {
    return this.val; // refers to current object
  },
};
const arrowFn = {
  val: 200,
  getValue: () => this.val, // refers to global scope
};
console.log(normalFn.getValue()); // 100
console.log(arrowFn.getValue());  // undefined

// 🔹 19. Closures
function counter() {
  let count = 0;
  return function () {
    count++;
    return count;
  };
}
let inc = counter();
console.log(inc()); // 1
console.log(inc()); // 2

// 🔹 20. Pure Function
function pureAdd(a, b) {
  return a + b; // No side effects
}
console.log(pureAdd(2, 3)); // 5

// 🔹 21. Impure Function
let total = 0;
function addToTotal(n) {
  total += n; // modifies outer variable (side effect)
}
addToTotal(5);
console.log(total); // 5

// 🔹 22. Recursion
function fact(n) {
  return n === 1 ? 1 : n * fact(n - 1);
}
console.log(fact(5)); // 120

// 🔹 23. Function Constructor
let adder = new Function("a", "b", "return a + b");
console.log(adder(10, 20)); // 30

// 🔹 24. Generator Function
function* genNumbers() {
  yield 1;
  yield 2;
  yield 3;
}
const gen = genNumbers();
console.log(gen.next().value); // 1
console.log(gen.next().value); // 2

// 🔹 25. Async Function
async function fetchData() {
  return "Data fetched!";
}
fetchData().then(console.log); // "Data fetched!"

// 🔹 26. Function Composition
const double = x => x * 2;
const increment = x => x + 1;
const composed = x => double(increment(x));
console.log(composed(3)); // 8

// 🔹 27. Default + Rest Together
function mix(a = 10, ...rest) {
  console.log(a, rest);
}
mix(5, 6, 7); // 5 [6,7]

// 🔹 28. Parameter Destructuring
function showUser({ name, age }) {
  console.log(`${name} is ${age} years old.`);
}
showUser({ name: "Amit", age: 25 });

// 🔹 29. Function Metadata
function demo(a, b) {}
console.log(demo.length); // 2 (number of parameters)
console.log(demo.name);   // "demo"

// 🔹 30. Interview Key Points
// ✅ Function declarations are hoisted; expressions are not
// ✅ Arrow functions don’t have their own `this`, `arguments`, or `prototype`
// ✅ Closures remember variables from their lexical scope
// ✅ call(), apply(), bind() → change `this` context
// ✅ Pure functions → no side effects
// ✅ IIFE executes immediately
// ✅ Default + Rest + Spread often used together
// ✅ async/await built on Promises
// ✅ Functions are first-class citizens (can be passed/returned)
// ✅ Always use arrow functions carefully inside objects & classes
