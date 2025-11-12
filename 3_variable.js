// =============================================
// 1. VARIABLES AND DATA TYPES
// =============================================
// 1 String
// 2 Boolean
// 3 Number
// 4 Bigint
// 5 null
// 6 undefine
// 7 symbol


// Variable declarations
console.table({globalVar,blockVar})
var globalVar;
let blockVar;
// const constantVar;

// Data Types
console.log("\n--- Primitive Data Types ---");
const stringType = "Hello World";
const numberType = 42;
const bigIntType = 9007199254740991n;
const booleanType = true;
const nullType = null;
const undefinedType = undefined;
const symbolType = Symbol('unique');

//other Premetive data types same data type as name expect null (Object)
console.log("nullType:", nullType, "- Type:", typeof nullType);

// Reference Types
console.log("\n--- Reference Data Types ---");
const arrayType = [1, 2, 3, 4, 5];
const objectType = { name: "John", age: 30 };
const functionType = function() { return "I'm a function"; };
const dateType = new Date();

//other all non-premetive data type are object except function
console.log("functionType:", functionType(), "- Type:", typeof functionType);