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

Press **Clear**, then **1 → 2 → + → 7 → − → 1 → =**. Watch the display after each press.

| Press | What the screen shows | What JavaScript remembers |
| --- | --- | --- |
| **1**, then **2** | `1`, then `12` | The current entry grows from `"1"` to `"12"`. |
| **+** | `12` | Saves `12` as the first number and `+` as the operation. Clears the current entry for the next digit. |
| **7** | `7` | Keeps `12` and `+` in memory. The current entry is now `"7"`. |
| **−** | `19` | Finishes `12 + 7`, saves `19` as the new first number, and sets `−` as the next operation. Clears the current entry. |
| **1** | `1` | Still has `19` and `−` in memory. The current entry is now `"1"`. |
| **=** | `18` | Finishes `19 − 1`, keeps the result, and clears the pending operation. |

**How to read it.** Read one row per button press, starting with a cleared display. Pause at **7** and at the second **1**. Each new digit takes over the screen while the calculator keeps the earlier number in memory. At **−**, watch for **19** before pressing anything else. That one click finishes the addition and sets up the subtraction.

**What you just did.** You followed `19` from the first result to the first number in the next calculation. That's why `19` is still used after the screen changes to `1`.

## Check the behavior

| Try | Expected result |
| --- | --- |
| `12 + 7 - 1 =` | `19` at the minus key and `18` at the end. This calculator finishes one pair at a time. |
| `8 / 0 =` | `Nice try. You can't divide by zero.` The display can accept a fresh number afterward. |
| `0.5 + 0.25 =` | `0.75`. The calculator permits one decimal point per entry. |
| Type `123`, then press **Backspace**. | `12`. |
| Press **Clear** after any calculation. | `0`. Pending values and operations also reset. |

## If you get stuck

| What you see | What it means | What to check first |
| --- | --- | --- |
| `12 + 7` ends up as `127`. | The digits were joined as text when they should have been added as numbers. | Check where `calculate()` converts `currentInput` before calling `operate()`. |
| Pressing `−` after `12 + 7` never shows `19`. | The second operator may be replacing `+` before the first pair runs. | Check that `chooseOperator()` finishes the pending calculation before saving the new operator. |

**How to read it.** Use the chained calculation to find the first key where the display differs from the trace.

## Project files

- `index.html` is the browser entry point and loads the JavaScript.
- `script.js` connects button and keyboard input to the math functions and updates the display.
- `style.css` arranges the keypad, display, and button styles.
