# Project 05 · Calculator

A browser calculator built for [The Odin Project’s Foundations Calculator project](https://www.theodinproject.com/lessons/foundations-calculator). Press the buttons to enter numbers and an operation. JavaScript remembers the choices, performs the calculation, and updates the display. This project practices keeping track of what the user has entered across several clicks.

**Live demo** [Open the calculator](https://gregwrightbjj.github.io/odin-calculator/)

## Visual walkthrough

![Calculator keypad and display showing 75](docs/screenshots/calculator-browser.png)

**How to read it.** Read the display first. It shows the result of entering `72`, pressing `+`, then entering `3` and pressing `=`.

Try `7`, `2`, `+`, `3`, `=` and look for `75` in the display. [Open the project walkthrough](https://github.com/Gregwrightbjj/Full_Stack/blob/main/PROJECT_CHEAT_SHEETS/odin-calculator.md)

## Quick navigation

- [Try the calculator](#try-the-calculator)
- [Follow a calculation](#follow-a-calculation)
- [Check the behavior](#check-the-behavior)
- [Project files](#project-files)

## Try the calculator

Open the live demo or open `index.html` locally. In WSL, run this from the calculator’s project folder.

```bash
# Open index.html in Windows. Expect a display showing 0 and a keypad.
# wslpath converts the current project path into one Explorer can open.
explorer.exe "$(wslpath -w "$PWD/index.html")"
```

Use the keypad or type digits and operators. **Enter** and **=** calculate. **Backspace** removes the last character in your current entry. **Escape** clears the calculator.

## Follow a calculation

Try **1 → 2 → + → 7 → =**.

| Button | What the code remembers | What you see |
| --- | --- | --- |
| **1**, **2** | The digits are joined as text, so `"1" + "2"` produces `"12"`. | `12` |
| **+** | Converts the entry to the number `12`, saves it and the operator, then starts a fresh entry. | `12` |
| **7** | Stores `"7"` in the current entry. | `7` |
| **=** | Converts `"7"` to a number and calls `operate("+", 12, 7)`. | `19` |

The result stays available for follow-up math. Press **+ → 1 → =** to get **20**. Press a digit immediately after a result to start a new number.

## Check the behavior

| Try | Expected result |
| --- | --- |
| `12 + 7 - 1 =` | `19` at the minus key and `18` at the end. This calculator finishes one pair at a time. |
| `8 / 0 =` | `Nice try. You can't divide by zero.` The display can accept a fresh number afterward. |
| `0.5 + 0.25 =` | `0.75`. The calculator permits one decimal point per entry. |
| Type `123`, then press **Backspace**. | `12`. |
| Press **Clear** after any calculation. | `0`. Pending values and operations also reset. |

## Project files

- `index.html` is the browser entry point and loads the JavaScript.
- `script.js` connects button and keyboard input to the math functions and updates the display.
- `style.css` arranges the keypad, display, and button styles.
