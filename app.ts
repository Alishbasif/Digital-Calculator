// const display = document.getElementById("display") as HTMLInputElement;
// const buttons = document.querySelectorAll(".btn");
// const equals = document.getElementById("equals") as HTMLButtonElement;
// const Clear = document.getElementById("clear") as HTMLButtonElement;
// const backspace = document.getElementById("backspace") as HTMLButtonElement;

// let CurrentInput: string = "";

// // Button click handling
// buttons.forEach(button => {
//   button.addEventListener("click", () => {
//     let value = (button as HTMLButtonElement).textContent!;

//     if (value === "√") {
//       currentInput = `Math.sqrt(${currentInput})`;
//     } else if (value === "^") {
//       currentInput += "**"; // exponentiation operator
//     } else if (value === "%") {
//       currentInput += "/100"; // percentage
//     } else {
//       currentInput += value;
//     }

//     display.value = currentInput;
//   });
// });

// // Equals (=)
// equals.addEventListener("click", () => {
//   try {
//     const result = new Function(`return ${currentInput}`)();
//     display.value = result;
//     currentInput = result.toString();
//   } catch {
//     display.value = "Error";
//     currentInput = "";
//   }
// });

// // Clear (C)
// clear.addEventListener("click", () => {
//   currentInput = "";
//   display.value = "";
// });

// // Backspace (⌫)
// backspace.addEventListener("click", () => {
//   currentInput = currentInput.slice(0, -1);
//   display.value = currentInput;
// });
