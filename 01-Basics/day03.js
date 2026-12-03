
// Day 3 - Strings

// 1. String Declaration

let firstName = "Gaurav";
let lastName = "Telange";

console.log(firstName); // Gaurav
console.log(lastName);  // Telange


// 2. String Concatenation

let fullName = firstName + " " + lastName;

console.log(fullName); // Gaurav Telange


// 3. Template Literals

let age = 19;

console.log(`My name is ${fullName} and I am ${age} years old.`);
// My name is Gaurav Telange and I am 19 years old.


// 4. String Length

let college = "DYPCET";

console.log(college.length); // 6


// 5. Basic String Methods

let text = "javascript";

console.log(text.toUpperCase()); // JAVASCRIPT
console.log(text.toLowerCase()); // javascript
console.log(text.charAt(0));     // j
console.log(text.includes("script")); // true
console.log(text.slice(0, 4));   // java


// 6. Removing Extra Spaces

let city = "  Kolhapur  ";

console.log(city.trim()); // Kolhapur
