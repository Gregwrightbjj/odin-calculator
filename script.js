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
    // Send back a message for the display if the user tries to divide by zero.
    if (second === 0) {
        return "Nice try. You can't divide by zero.";
    }

    return first / second;
}

function operate(operation, first, second) {
    // Call the math function that matches the symbol saved from the button.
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

const display = document.querySelector("#display");
const digitButtons = document.querySelectorAll("[data-digit]");
const operatorButtons = document.querySelectorAll("[data-operator]");
const equalsButton = document.querySelector('[data-action="equals"]');
const clearButton = document.querySelector('[data-action="clear"]');

// These hold the three parts of a calculation, such as 12, "+", and 7.
// null means that part is missing.
let firstNumber = null;
let operator = null;
let secondNumber = null;

// This holds the digits being typed. An empty string means we're waiting
// for the next digit. The display can still show the previous number.
let currentInput = "";

function enterDigit(digit) {
    // With no operator waiting, typing begins a fresh calculation.
    // Drop any previous result that was saved as the first number.
    if (operator === null) {
        firstNumber = null;
    }

    if (currentInput === "0") {
        // Replace a leading zero so clicking 0 and then 7 shows 7.
        currentInput = digit;
    } else {
        // Join the digits as text. "1" followed by "2" gives "12".
        currentInput += digit;
    }

    display.textContent = currentInput;
}

function clearCalculator() {
    // Wipe every piece of the calculation so the next click starts fresh.
    firstNumber = null;
    operator = null;
    secondNumber = null;
    currentInput = "";
    display.textContent = "0";
}

function calculate() {
    // Equals does nothing until both numbers and an operator are available.
    // An empty entry is different from the user actually typing zero.
    if (firstNumber === null || operator === null || currentInput === "") {
        return false;
    }

    // Convert the typed text to a number before doing any math.
    // Otherwise JavaScript could join "12" and "7" into "127".
    secondNumber = Number(currentInput);
    const result = operate(operator, firstNumber, secondNumber);

    if (typeof result === "string") {
        // The divide-by-zero message comes back as text.
        // Reset the calculation, then show the message in place of zero.
        clearCalculator();
        display.textContent = result;
        return false;
    }

    // Keep the full result for any follow-up math.
    // Show up to 12 significant digits to shorten long decimal answers.
    firstNumber = result;
    display.textContent = String(Number(result.toPrecision(12)));

    // This pair is finished. Wait for another operator or a fresh digit.
    operator = null;
    secondNumber = null;
    currentInput = "";
    return true;
}

function chooseOperator(nextOperator) {
    if (operator !== null && currentInput !== "") {
        // Example: in 12 + 7 -, clicking "-" first finishes 12 + 7.
        // Stop here if that calculation showed an error.
        if (!calculate()) {
            return;
        }
    } else if (operator === null && currentInput !== "") {
        // This is the first operator after typing a number. Save that number.
        firstNumber = Number(currentInput);
    }

    // Ignore an operator click when there is no number to start from.
    if (firstNumber === null) {
        return;
    }

    // If the user clicks two operators in a row, the second replaces the first.
    // Empty the entry so the next digit starts the second number.
    operator = nextOperator;
    currentInput = "";
}

for (const button of digitButtons) {
    // data-digit="7" in HTML becomes button.dataset.digit in JavaScript.
    button.addEventListener("click", () => enterDigit(button.dataset.digit));
}

for (const button of operatorButtons) {
    // The visible × button has data-operator="*", which is what operate expects.
    button.addEventListener("click", () => chooseOperator(button.dataset.operator));
}

// Give the browser the functions to run later, when these buttons are clicked.
equalsButton.addEventListener("click", calculate);
clearButton.addEventListener("click", clearCalculator);