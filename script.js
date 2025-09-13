const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentValue = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (button.classList.contains("btn-number")) {
      if (currentValue === "0" && value !== ".") {
        currentValue = value;
      } else {
        currentValue += value;
      }
      display.textContent = currentValue;
    }

    else if (button.classList.contains("btn-operator")) {
      currentValue += value
        .replace("÷", "/")
        .replace("×", "*")
        .replace("−", "-")
        .replace("+", "+");
      display.textContent = currentValue;
    }

    else if (button.classList.contains("btn-clear")) {
      currentValue = "";
      display.textContent = "0";
    }

    else if (button.classList.contains("btn-equal")) {
      try {
        currentValue = eval(currentValue).toString();
        display.textContent = currentValue;
      } catch {
        display.textContent = "Error";
        currentValue = "";
      }
    }
  });
});

// Keyboard support
document.addEventListener("keydown", (e) => {
  if ((e.key >= "0" && e.key <= "9") || "+-*/.".includes(e.key)) {
    currentValue += e.key;
    display.textContent = currentValue;
  } else if (e.key === "Enter") {
    try {
      currentValue = eval(currentValue).toString();
      display.textContent = currentValue;
    } catch {
      display.textContent = "Error";
      currentValue = "";
    }
  } else if (e.key === "Backspace") {
    currentValue = currentValue.slice(0, -1);
    display.textContent = currentValue || "0";
  } else if (e.key === "Escape") {
    currentValue = "";
    display.textContent = "0";
  }
});
