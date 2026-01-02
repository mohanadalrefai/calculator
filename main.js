const screen = document.getElementById("screen");
const buttons = document.querySelectorAll(".calc-button");
const operator = document.querySelectorAll(".operator");
const equal = document.getElementById("equal");
const clear = document.getElementById("clear");

let currentInput = "";
let justCalculated = false;

buttons.forEach((button) => {
  button.addEventListener("click", (e) => {
    const btn = e.target;
    const value = btn.innerText;

    // If the last action was a calculation, decide whether to start a new input
    if (justCalculated) {
      // If user pressed an operator, continue the equation
      if (btn.classList.contains("operator")) {
        screen.innerText = currentInput + value;
        currentInput = String(currentInput) + value;
        justCalculated = false;
        return;
      }

      // If user pressed clear, let the clear handler manage it
      if (btn.classList.contains("clear")) {
        return;
      }

      // Otherwise the user started a new number -> clear and start fresh
      screen.innerText = value;
      currentInput = value;
      justCalculated = false;
      return;
    }

    // Normal input flow
    screen.innerText += value;
    currentInput += value;
  });
});

equal.addEventListener("click", () => {
  try {
    let result = eval(currentInput);
    screen.innerText = result;
    currentInput = String(result);
    justCalculated = true;
  } catch (err) {
    screen.innerText = "Error";
    currentInput = "";
    justCalculated = false;
  }
});

clear.addEventListener("click", () => {
  screen.innerText = "";
  currentInput = "";
  justCalculated = false;
});
