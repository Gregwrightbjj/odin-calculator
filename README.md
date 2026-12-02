# Calculator

A browser calculator built for [The Odin Project’s Foundations Calculator project](https://www.theodinproject.com/lessons/foundations-calculator). The project brings together JavaScript functions, click events, DOM updates, and the logic needed to keep track of a calculation as the user enters it.

**Live demo** [Open the calculator](https://gregwrightbjj.github.io/odin-calculator/)

## Current progress

The arithmetic is ready to try in the browser Console. The HTML page loads `script.js`, and the script supports addition, subtraction, multiplication, and division. The display and keypad are the next checkpoint.

`operate(operation, first, second)` takes an operator and two numbers. A `switch` tells it which arithmetic function to call. For example, `operate("+", 3, 5)` calls `add(3, 5)` and returns `8`. Dividing by zero returns a message the display can show.

The script declares three variables for a calculation in progress:

| Variable | What it stores |
| --- | --- |
| `firstNumber` | The number entered before choosing an operator |
| `operator` | The chosen operation, such as `+` |
| `secondNumber` | The number entered after choosing an operator |

Each starts as `null`, which means that part of the calculation is still empty. The keypad will fill these values as the user clicks.

## Try it locally

1. Open `index.html` in a browser. At this stage, a blank page is expected.
2. Open **Developer Tools → Console**. In Chrome on Windows, press **F12** and select **Console**.
3. Type any of the checks below and press **Enter**.

| Try | Expected result |
| --- | --- |
| `add(3, 5)` | `8` |
| `subtract(9, 4)` | `5` |
| `multiply(3, 4)` | `12` |
| `divide(12, 4)` | `3` |
| `operate("+", 3, 5)` | `8` |
| `operate("/", 8, 0)` | `Nice try. You can't divide by zero.` |

## Build plan

- [x] Write the four arithmetic functions and connect them through `operate()`.
- [x] Set up variables for the two numbers and the selected operator.
- [ ] Build the display and keypad with digits, operators, equals, and Clear.
- [ ] Connect digit clicks to the display so pressing `1` and then `2` enters `12`.
- [ ] Calculate one pair at a time. For example, `12 + 7 - 1 =` shows `19` when the minus button is pressed and `18` at the end.
- [ ] Round long decimal results, handle early equals and repeated operators, and show a divide-by-zero message. Clear should reset the entire calculation, and a digit pressed after a result should start a fresh number.

Odin’s optional extensions are decimal input, a backspace button, and keyboard controls.

## Project files

- `index.html` is the browser entry point and loads the JavaScript.
- `script.js` contains the math functions and variables for the calculation.
