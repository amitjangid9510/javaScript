/*  
===========================================
 BASIC LOOPS  
===========================================

1️⃣ BASIC LOOPS
   1 for
   2 while
   3 do...while
   4 for...of
   5 for...in   ← (use with objects, not arrays)
*/


const arr = [10, 20, 30];

for (let i = 0; i < arr.length; i++) {
  console.log("for loop:", arr[i]);
}

// -------------------------------------------

let i = 0;
while (i < arr.length) {
  console.log("while loop:", arr[i]);
  i++;
}

// -------------------------------------------

let j = 0;
do {
  console.log("do...while loop:", arr[j]);
  j++;
} while (j < arr.length);

// -------------------------------------------

for (const value of arr) {
  console.log("for...of loop:", value);
}

// -------------------------------------------

const person = { name: "Amit", age: 25, city: "Delhi" };
for (const key in person) {
  console.log("for...in loop:", key, ":", person[key]);
}
