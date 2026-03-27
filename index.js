// REQUIRE (import files)
const math = require('./math');
const logMessage = require('./logger');

// VARIABLE DECLARATION
let num1 = 5;
let num2 = 10;

// USING REUSED FUNCTIONS
let sum = math.add(num1, num2);
let product = math.multiply(num1, num2);

// LOOP
console.log("Loop Output:");
for (let i = 1; i <= 3; i++) {
    console.log("Iteration:", i);
}

// EVENT HANDLING
logMessage("Application started");

// OUTPUT
console.log("Sum:", sum);
console.log("Product:", product);