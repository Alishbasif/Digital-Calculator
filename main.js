var display = document.getElementById("display");
var equal = document.getElementById("equal");
var clear = document.getElementById("clear");
var backSpace = document.getElementById("backspace");
var decimal = document.getElementById("decimal");
var Buttons = document.querySelectorAll(".btn");
var currentInput = "";
// Button Clicking Handling
Buttons.forEach(function (Button) {
    Button.addEventListener("click", function () {
        var value = Button.textContent;
        if (value === '√') {
            currentInput = "Mathsqrt".concat(currentInput);
        }
        if (value === '%') {
            currentInput += '/100';
        }
        else {
            currentInput += value;
        }
        display.value = currentInput;
    });
});
// backspace
backSpace.addEventListener("click", function () {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
});
// clear 
clear.addEventListener('click', function () {
    currentInput = "";
    display.value = currentInput;
});
// equal
equal.addEventListener('click', function () {
    try {
        var result = new Function("return".concat(currentInput))();
        display.value = result;
        currentInput = result.toString();
    }
    catch (_a) {
        display.value = "Error";
        currentInput = "";
    }
});
