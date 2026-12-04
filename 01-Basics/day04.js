
// Day 4 - Type Conversion

// 1. String to Number

let age = "19";

console.log(Number(age)); // 19
console.log(typeof Number(age)); // number


// 2. Number to String

let marks = 90;

console.log(String(marks)); // 90
console.log(typeof String(marks)); // string


// 3. String to Boolean

console.log(Boolean("Hello")); // true
console.log(Boolean(""));      // false


// 4. Number to Boolean

console.log(Boolean(1)); // true
console.log(Boolean(0)); // false


// 5. parseInt() and parseFloat()

let num1 = "100.50";
let num2 = "25.75";

console.log(parseInt(num1));   // 100
console.log(parseFloat(num2)); // 25.75


// 6. Automatic Type Conversion

let result = "10" + 5;

console.log(result);        // 105
console.log(typeof result); // string

let total = "10" - 5;

console.log(total);        // 5
console.log(typeof total); // number
