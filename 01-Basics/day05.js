
// Day 5 - If Else Statements

// 1. Simple If

let age = 19;

if (age >= 18) {
    console.log("You are eligible to vote");
}

// Output:
// You are eligible to vote


// 2. If Else

let marks = 75;

if (marks >= 40) {
    console.log("Pass");
} else {
    console.log("Fail");
}

// Output:
// Pass


// 3. If Else If

let score = 85;

if (score >= 90) {
    console.log("Grade A");
} else if (score >= 75) {
    console.log("Grade B");
} else if (score >= 50) {
    console.log("Grade C");
} else {
    console.log("Fail");
}

// Output:
// Grade B


// 4. Even or Odd

let num = 7;

if (num % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}

// Output:
// Odd


// 5. Positive, Negative or Zero

let number = -5;

if (number > 0) {
    console.log("Positive");
} else if (number < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}

// Output:
// Negative
