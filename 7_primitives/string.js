
const str = "  Hello Amit  ";

console.log(str.charAt(1)); // " "

console.log(str.charCodeAt(1)); // 32
console.log("🌍".codePointAt(0)); // 127757
console.log("Hello".concat(" ", "World")); // "Hello World"
console.log(str.includes("Amit")); // true
console.log(str.startsWith("  He")); // true
console.log(str.endsWith("it  "));   // true
console.log(str.indexOf("Amit")); // 8
console.log(str.lastIndexOf("l")); // 4
console.log(str[1]); // " "
console.log("Hi ".repeat(3)); // "Hi Hi Hi "
console.log("banana".replace("a", "A")); // "Banana"
console.log("banana".replaceAll("a", "A")); // "bAnAnA"
console.log("abc123".match(/[0-9]/)); // ['1']
for (const match of "test1test2".matchAll(/t(e)(st(\d?))/g)) {
  console.log(match[0]); // "test1", "test2"
}
console.log(str.slice(2, 7)); // "Hello"
console.log(str.substring(2, 7)); // "Hello"
console.log(str.substr(2, 5)); // "Hello"
console.log("AMIT".toLowerCase()); // "amit"
console.log("amit".toUpperCase()); // "AMIT"
console.log("İ".toLocaleLowerCase("tr")); // "i"
console.log(str.trim()); // "Hello Amit"
console.log(str.trimStart()); // "Hello Amit  "
console.log(str.trimEnd());   // "  Hello Amit"
console.log("Amit, Raj, Kiran".split(", ")); // ['Amit','Raj','Kiran']
console.log("Amit123".search(/\d/)); // 4
console.log("a".localeCompare("b")); // -1
console.log("\u0041\u0301".normalize("NFC")); // "Á"
console.log(String.fromCodePoint(128512)); // 😀
console.log("istanbul".toLocaleUpperCase("tr")); // "İSTANBUL"
console.log("İSTANBUL".toLocaleLowerCase("tr")); // "istanbul"


/*
=====================================================================
     ⚙️ STATIC METHODS           | ES Version   
=====================================================================
*/

console.log(String.fromCharCode(65, 66, 67)); // "ABC"
console.log(String.fromCodePoint(9731, 9733)); // "☃★"
console.log(String(123)); // "123"


/*
=====================================================================
     🧱 PROTOTYPE METHODS        | ECMAScript Version   
=====================================================================
*/

console.log(Object.getOwnPropertyNames(String.prototype));

/*
 CATEGORY SUMMARY
=====================================================================
| MUTABLE            | 0      | ❌ No     | (Strings are immutable)   |
| IMMUTABLE          | 30+    | ❌ No     | slice(), replace(), trim()|
| STATIC             | 3      | ❌ No     | fromCharCode(), fromCodePoint() |
| PROTOTYPE          | ~25+   | ❌ No     | toUpperCase(), includes() |
*/
