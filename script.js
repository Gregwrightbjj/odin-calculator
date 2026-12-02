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
    // Send a message to the display if the user tries to divide by zero.
    if (second === 0) {
        return "Nice try. You can't divide by zero.";
    }

    return first / second;
}

function operate(operation, first, second) {
    // Pick the math function that matches the operator the user entered.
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

// Find the display and buttons using their IDs or data attributes in index.html.
const display = document.querySelector("#display");
const digitButtons = document.querySelectorAll("[data-digit]");
const operatorButtons = document.querySelectorAll("[data-operator]");
const decimalButton = document.querySelector('[data-action="decimal"]');
const backspaceButton = document.querySelector('[data-action="backspace"]');
const equalsButton = document.querySelector('[data-action="equals"]');
const clearButton = document.querySelector('[data-action="clear"]');

// These are the three parts of a calculation like 12 + 7.
// null means that part is missing or has been cleared.
let firstNumber = null;
let operator = null;
let secondNumber = null;

// Keep the current entry as text so we can join digits, show a trailing
// decimal point, and remove a character. Convert it to a number for math.
let currentInput = "";

function updateEntry(entry, displayText = entry || "0") {
    // Usually the display shows the entry itself, or 0 if the entry is empty.
    // We can also pass a result or message to show while the entry is empty.
    currentInput = entry;
    display.textContent = displayText;

    // .includes(".") returns true if this entry already has a decimal point.
    // Setting disabled to true makes the browser disable the button.
    decimalButton.disabled = currentInput.includes(".");
}

function enterDigit(digit) {
    if (operator === null) {
        // A digit after a finished calculation starts a fresh calculation.
        firstNumber = null;
    }

    if (currentInput === "0") {
        // Replace a leading zero so 0 followed by 7 displays 7.
        updateEntry(digit);
    } else {
        // Join the new digit to the current text. "1" + "2" becomes "12".
        updateEntry(currentInput + digit);
    }
}

function enterDecimal() {
    // Check here too because a keyboard press can call this function directly.
    if (currentInput.includes(".")) {
        return;
    }

    if (operator === null) {
        // Starting with a decimal point also starts a fresh calculation.
        firstNumber = null;
    }

    // If the entry is empty, begin with "0." so typing .5 displays 0.5.
    updateEntry((currentInput || "0") + ".");
}

function eraseLastCharacter() {
    // Backspace edits the number currently being typed.
    // Leave a displayed result alone if there is no active entry.
    if (currentInput === "") {
        return;
    }

    // slice(0, -1) keeps everything except the last character.
    // If it removes a dot, updateEntry enables the decimal button again.
    updateEntry(currentInput.slice(0, -1));
}

function clearCalculator() {
    // Wipe the saved numbers, pending operator, and current entry.
    firstNumber = null;
    operator = null;
    secondNumber = null;
    updateEntry("");
}

function calculate() {
    // An empty entry means the user hasn't supplied the second number.
    // A typed zero is "0", so it still counts as an entry.
    if (firstNumber === null || operator === null || currentInput === "") {
        return false;
    }

    // Number() turns the typed text into a value JavaScript can calculate with.
    secondNumber = Number(currentInput);
    const result = operate(operator, firstNumber, secondNumber);

    if (typeof result === "string") {
        // Divide by zero returns a message. Reset the math and show that message.
        clearCalculator();
        updateEntry("", result);
        return false;
    }

    // Save the full result for follow-up math and shorten it for the display.
    firstNumber = result;
    operator = null;
    secondNumber = null;
    updateEntry("", String(Number(result.toPrecision(12))));
    return true;
}

function chooseOperator(nextOperator) {
    if (operator !== null && currentInput !== "") {
        // In 12 + 7 -, clicking - first finishes the pair 12 + 7.
        // If that pair caused a divide-by-zero error, stop here.
        if (!calculate()) {
            return;
        }
    } else if (operator === null && currentInput !== "") {
        // Save the number the user just typed as the first number.
        firstNumber = Number(currentInput);
    }

    // An operator needs a starting number.
    if (firstNumber === null) {
        return;
    }

    // Pressing two operators in a row replaces the earlier one.
    // Keep the display visible and empty the entry for the next number.
    operator = nextOperator;
    updateEntry("", display.textContent);
}

for (const button of digitButtons) {
    // data-digit="7" in HTML can be read as button.dataset.digit.
    button.addEventListener("click", () => enterDigit(button.dataset.digit));
}

for (const button of operatorButtons) {
    button.addEventListener("click", () => chooseOperator(button.dataset.operator));
}

decimalButton.addEventListener("click", enterDecimal);
backspaceButton.addEventListener("click", eraseLastCharacter);
equalsButton.addEventListener("click", calculate);
clearButton.addEventListener("click", clearCalculator);

document.addEventListener("keydown", (event) => {
    // Leave browser shortcuts like Ctrl+R alone. Shift is allowed because
    // some keyboards need Shift to type + and *.
    if (event.ctrlKey || event.altKey || event.metaKey) {
        return;
    }

    // event.key is the character or key name the browser reports.
    // The pattern checks for exactly one digit between 0 and 9.
    const key = event.key;

    if (/^[0-9]$/.test(key)) {
        enterDigit(key);
    } else if (key === ".") {
        enterDecimal();
    } else if (["+", "-", "*", "/"].includes(key)) {
        chooseOperator(key);
    } else if (key === "=" || key === "Enter") {
        calculate();
    } else if (key === "Backspace") {
        eraseLastCharacter();
    } else if (key === "Escape") {
        clearCalculator();
    } else {
        // Let the browser handle keys the calculator doesn't use, like Tab.
        return;
    }

    // The calculator handled this key. For example, Enter should calculate
    // once even if a button is focused and would normally be clicked by Enter.
    event.preventDefault();
});