/*
     MUTABLE METHODS         | ES Version   
-----------------------------|-----------
 Object.defineProperty()     | ES5 (2009)           
 Object.defineProperties()   | ES5 (2009)           
 Object.setPrototypeOf()     | ES6 (2015)           
 Object.assign()             | ES6 (2015)  

 Object.seal()               | ES5 (2009)           
 Object.freeze()             | ES5 (2009)           
 Object.preventExtensions()  | ES5 (2009)           
*/

/*
   IMMUTABLE METHODS         | ES Version 
-----------------------------|-------------------
 Object.create()             | ES5 (2009)           
 Object.getPrototypeOf()     | ES5 (2009)           
 Object.getOwnPropertyNames()| ES5 (2009)           
 Object.getOwnPropertySymbols() | ES6 (2015)        
 Object.getOwnPropertyDescriptor() | ES5 (2009)     
 Object.getOwnPropertyDescriptors() | ES8 (2017)            
 Object.is()                 | ES6 (2015)           
 Object.keys()               | ES5 (2009)           
 Object.values()             | ES8 (2017)           
 Object.entries()            | ES8 (2017)           
 Object.hasOwn()             | ES2022               
 Object.fromEntries()        | ES10 (2019)          
 Object.groupBy()            | ES2024               
*/


/*
   STATIC METHODS            | ES Version   
-----------------------------|-------------------
 Object.isFrozen()           | ES5 (2009)           
 Object.isSealed()           | ES5 (2009)           
 Object.isExtensible()       | ES5 (2009)           
 Object.is()                 | ES6 (2015)           
 Object.fromEntries()        | ES10 (2019)          
 Object.groupBy()            | ES2024               
*/


/*
=====================================================================
     🔧 MUTABLE METHODS         | ES Version   
=====================================================================
*/

const user = { name: "Amit", age: 25 };

// ES5 — define or modify property
Object.defineProperty(user, "country", { value: "India", writable: true });

// ES5 — define multiple properties
Object.defineProperties(user, {
  role: { value: "Developer" },
  active: { value: true },
});

// ES6 — change prototype
const proto = { greet() { console.log("Hello"); } };
Object.setPrototypeOf(user, proto);
user.greet(); // "Hello"

// ES6 — merge properties (modifies target)
const merged = Object.assign(user, { married: true });
console.log(merged); // { name: "Amit", age: 25, country: "India", role: "Developer", active: true, married: true }

// ES5 — seal object (no add/remove, can modify)
Object.seal(user);
console.log(Object.isSealed(user)); // true

// ES5 — freeze object (no modify at all)
Object.freeze(user);
console.log(Object.isFrozen(user)); // true

// ES5 — prevent adding new properties
Object.preventExtensions(user);
console.log(Object.isExtensible(user)); // false


/*
=====================================================================
     🧩 IMMUTABLE METHODS       | ES Version   
=====================================================================
*/

// ES5 — create new object with prototype
const personProto = { greet() { return "Hi"; } };
const person = Object.create(personProto);
console.log(person.greet()); // "Hi"


// ES5 — get own property names
console.log(Object.getOwnPropertyNames(user)); // ["name","age","country","role","active","married"]

// ES6 — get symbol properties
const sym = Symbol("id");
const emp = { [sym]: 123 };
console.log(Object.getOwnPropertySymbols(emp)); // [Symbol(id)]

// ES5 — get property descriptor
console.log(Object.getOwnPropertyDescriptor(user, "name"));

// ES8 — get all property descriptors
console.log(Object.getOwnPropertyDescriptors(user));

// ES5 — check object state
console.log(Object.isFrozen(user)); // true
console.log(Object.isSealed(user)); // true
console.log(Object.isExtensible(user)); // false

// ES6 — strict equality (handles NaN, -0)
console.log(Object.is(NaN, NaN)); // true
console.log(Object.is(-0, +0));   // false

// ES5 — get enumerable keys
console.log(Object.keys(user));

// ES8 — get values
console.log(Object.values(user));

// ES8 — get key-value pairs
console.log(Object.entries(user));

// ES2022 — modern check property existence
console.log(Object.hasOwn(user, "name")); // true

// ES10 — convert entries to object
const arrPairs = [["a", 1], ["b", 2]];
console.log(Object.fromEntries(arrPairs)); // { a:1, b:2 }

// ES2024 — group array elements
const users = [
  { name: "Amit", age: 25 },
  { name: "Raj", age: 25 },
  { name: "Kiran", age: 30 }
];
console.log(Object.groupBy(users, u => u.age));
// { 25: [...], 30: [...] }


/*
=====================================================================
     ⚙️ STATIC METHODS           | ES Version   
=====================================================================
*/

// ES5 — check freeze/seal/extensible
console.log(Object.isFrozen(user));      // true
console.log(Object.isSealed(user));      // true
console.log(Object.isExtensible(user));  // false

// ES6 — strict equality
console.log(Object.is(1, 1)); // true

// ES10 — convert entries back to object
const entries = [["x", 10], ["y", 20]];
console.log(Object.fromEntries(entries)); // { x:10, y:20 }

// ES2024 — group data by key
const cars = [
  { brand: "Tata", type: "SUV" },
  { brand: "BMW", type: "Sedan" },
  { brand: "Mahindra", type: "SUV" }
];
console.log(Object.groupBy(cars, c => c.type));
// { SUV: [...], Sedan: [...] }


/*
=====================================================================
     🧱 PROTOTYPE METHODS        | ECMAScript Version   
=====================================================================
*/

const obj = { id: 101, role: "dev" };

// ES1 — check property existence
console.log(obj.hasOwnProperty("id")); // true

// ES1 — convert to string
console.log(obj.toString()); // [object Object]

// ES1 — get primitive value
console.log(obj.valueOf()); // { id: 101, role: "dev" }

// ES1 — check if in prototype chain
const protoBase = {};
console.log(protoBase.isPrototypeOf(obj)); // false

// ES1 — check if property is enumerable
console.log(obj.propertyIsEnumerable("id")); // true

// ES3 — legacy prototype accessor (avoid)
console.log(obj.__proto__ === Object.prototype); // true

