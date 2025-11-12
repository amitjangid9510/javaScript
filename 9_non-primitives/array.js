console.log(typeof []); // "object"
console.log(Array.isArray([])); // true

// 1️⃣ CREATION & INITIALIZATION
let a1 = new Array(3);          
let a2 = Array.of(1, 2, 3);    
let a3 = Array.from("Amit");   

// 2️⃣ ACCESSING ELEMENTS
let ar1r = [10, 20, 30, 40];
arr1.at(-1);      
arr1[0];         


arr.push(50);          
arr.pop();            
arr.unshift(5);       
arr.shift();            
arr.splice(1, 2, 'x');  
arr.fill(0);           
[1,2,3,4].copyWithin(2,0); 


// 4️⃣ SEARCHING & CHECKING
let nums = [1, 2, 3, 4, 2];
nums.indexOf(2);              
nums.lastIndexOf(2);         
nums.includes(3);             
nums.findIndex(x => x > 2);    
nums.findLast(x => x > 2);    
nums.findLastIndex(x => x > 2);


// 5️⃣ TRANSFORMING
[1,[2,[3]]].flat(2);                      
[1,2,3].flatMap(x => [x, x*2]);          


// 6️⃣ SORTING & REVERSING
[3,1,2].sort();          
[3,1,2].toSorted();      
[1,2,3].reverse();      
[1,2,3].toReversed();


// 7️⃣ JOINING & SPLITTING
[1,2,3].join('-');             
[1,2].toString();                
[1000].toLocaleString('en-IN');  


// 9️⃣ COMBINING ARRAYS
[1,2].concat([3,4]);             
[1,2,3].toSpliced(1,1,'x');       
[1,2,3].with(1,99);               
[...['a','b'], ...['c','d']];     


// 13️⃣ STATIC METHODS (ON ARRAY CLASS)
Array.isArray([]); 
Array.from("Amit");      
Array.from([1, 2, 3], x => x * 2);      
Array.of(1, 2, 3); 
Array.of(3);        
Array(3);           
console.log(Array.length);  
console.log(Array.name);  

async function* gen() {
  yield 1; yield 2; yield 3;
}
await Array.fromAsync(gen(), x => x * 2); 


/*  
  ITERATION METHODS
   1 forEach()
   2 map()
   3 filter()
   4 reduce()
   5 reduceRight()
   6 some()
   7 every()
   8 find()
   9 findIndex()
   10 flatMap()
*/

const arr = [1, 2, 3, 4, 5];

arr.forEach((value, index, array) => {console.log(`${index} ${value}`);});
const doubled1 = arr.map(value => value * 2);
const even = arr.filter(value => value % 2 === 0);
const sum1 = arr.reduce((acc, value) => acc + value, 0);
const hasEven = arr.some(value => value % 2 === 0);
const allPositive = arr.every(value => value > 0);
const firstEven = arr.find(value => value % 2 === 0);
const firstEvenIndex = arr.findIndex(value => value % 2 === 0);
const flatResult = arr.flatMap(value => [value, value * 2]);

/*
      MUTATING METHODS       |  ES Version  
-----------------------------|------------
 push()                      | ES1 (1997)           
 pop()                       | ES1 (1997)           
 shift()                     | ES1 (1997)           
 unshift()                   | ES1 (1997)           
 splice()                    | ES1 (1997)           
 sort()                      | ES1 (1997)          
 reverse()                   | ES1 (1997) 
 fill()                      | ES6 (2015)           
 copyWithin()                | ES6 (2015)           
*/

/*
     NON-MUTATING METHODS    |  ES Version  
-----------------------------|------------
 concat()                    | ES1 (1997)           
 slice()                     | ES3 (1999)           
 join()                      | ES1 (1997)           
 toString()                  | ES1 (1997)  
 valueOf()                   | ES1 (1997)          
 toLocaleString()            | ES3 (1999)  
 forEach()                   | ES5 (2009) 
 indexOf()                   | ES5 (2009)           
 lastIndexOf()               | ES5 (2009)  
 every()                     | ES5 (2009)           
 some()                      | ES5 (2009)           
 map()                       | ES5 (2009)           
 filter()                    | ES5 (2009)           
 reduce()                    | ES5 (2009)           
 reduceRight()               | ES5 (2009) 
 includes()                  | ES7 (2016)  
 find()                      | ES6 (2015)           
 findIndex()                 | ES6 (2015)           
 entries()                   | ES6 (2015)           
 keys()                      | ES6 (2015)           
 values()                    | ES6 (2015)                   
 flat()                      | ES10 (2019)          
 flatMap()                   | ES10 (2019)          
 at()                        | ES2022              
 findLast()                  | ES2023               
 findLastIndex()             | ES2023            
 toSorted()                  | ES2023               
 toReversed()                | ES2023               
 toSpliced()                 | ES2023               
 with()                      | ES2023               
*/

/*
     STATIC METHODS  |  ES Version  
---------------------|-------------
 Array.isArray()     | ES5 (2009)           
 Array.from()        | ES6 (2015)           
 Array.of()          | ES6 (2015)           
 Array.fromAsync()   | ES2023           
*/
