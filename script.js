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


// #display means "find the HTML element whose id is display."
// We keep a reference to it so we can change what it shows.
const display = document.querySelector("#display");

// [data-digit] means "find every element that has a data-digit attribute."
// This gives us the ten number buttons, from 0 through 9.
const digitButtons = document.querySelectorAll("[data-digit]");

// The quotes make "0" text. While the user is typing, we want to join
// digits together. Joining "1" and "2" gives "12". Adding 1 and 2 gives 3.
let currentInput = "0";

// digit is the text from the button the user clicked, such as "7".
function enterDigit(digit) {
    if (currentInput === "0") {
        // Replace the starting zero. Clicking 7 changes "0" to "7".
        currentInput = digit;
    } else {
        // += adds the new digit to the end of the existing text.
        // If we already have "7" and click 2, we get "72".
        currentInput += digit;
    }

    // currentInput holds the value in JavaScript.
    // textContent copies that value onto the screen.
    display.textContent = currentInput;
}

// Go through the ten number buttons and set up a click listener on each.
for (const button of digitButtons) {
    // This little function runs later, every time this button is clicked.
    button.addEventListener("click", () => {
        // dataset.digit reads the button's data-digit value.
        // For example, data-digit="7" passes "7" into enterDigit.
        enterDigit(button.dataset.digit);
    });
}