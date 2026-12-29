
function operate(num1, num2, callback) {
    return callback(num1, num2);
}

// Addition
function add(a, b) {
    return a + b;
}

// Subtraction
function subtract(a, b) {
    return a - b;
}

// Multiplication
function multiply(a, b) {
    return a * b;
}

// Division
function divide(a, b) {
    return a / b;
}

// Perform operations using callbacks
console.log("Addition:", operate(10, 5, add));

console.log("Subtraction:", operate(10, 5, subtract));

console.log("Multiplication:", operate(10, 5, multiply));

console.log("Division:", operate(10, 5, divide));
