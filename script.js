function add(first, second) {
    return first + second;
}

function subtract(first, second) {
    return first - second;
}

function multiply(first, second) {
    return first * second;
}

function divide(first, second) {
    // Catch a zero divisor here so we can show a message on the display later.
    if (second === 0) {
        return "Nice try. You can't divide by zero.";
    }

    return first / second;
}

// null means that part of the calculation hasn't been entered yet.
let firstNumber = null;
let operator = null;
let secondNumber = null;

function operate(operation, first, second) {
    // Match the chosen symbol to the math function it represents.
    switch (operation) {
        case "+":
            return add(first, second);
        case "-":
            return subtract(first, second);
        case "*":
            return multiply(first, second);
        case "/":
            return divide(first, second);
    }
}