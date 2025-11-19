var display = document.getElementById("display");
var buttons = document.querySelectorAll(".btn");
var equals = document.getElementById("equals");
var clear = document.getElementById("clear");
var backspace = document.getElementById("backspace");
var currentInput = "";
// Button click handling
buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        var value = button.textContent;
        if (value === "√") {
            currentInput = "Math.sqrt(".concat(currentInput, ")");
        }
        else if (value === "^") {
            currentInput += "**"; // exponentiation operator
        }
        else if (value === "%") {
            currentInput += "/100"; // percentage
        }
        else {
            currentInput += value;
        }
        display.value = currentInput;
    });
});
// Equals (=)
equals.addEventListener("click", function () {
    try {
        var result = new Function("return ".concat(currentInput))();
        display.value = result;
        currentInput = result.toString();
    }
    catch (_a) {
        display.value = "Error";
        currentInput = "";
    }
});
// Clear (C)
clear.addEventListener("click", function () {
    currentInput = "";
    display.value = "";
});
// Backspace (⌫)
backspace.addEventListener("click", function () {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
});
