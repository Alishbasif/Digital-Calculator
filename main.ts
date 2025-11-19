// const display = document.getElementById("display")as HTMLInputElement;
// const equal = document.getElementById("equal")as HTMLElement;
// const clear = document.getElementById("clear")as HTMLElement;
// const backSpace = document.getElementById("backspace")as HTMLElement;
// const decimal = document.getElementById("decimal")as HTMLElement;
// const Buttons = document.querySelectorAll(".btn");

// let currentInput:string = "";

// // Button Clicking Handling
// Buttons.forEach(Button =>{
//     Button.addEventListener("click" ,()=>{
//         let value = (Button as HTMLButtonElement).textContent!
//         if (value === '√' ){
//             currentInput = `Math.sqrt(${currentInput})`;
//         }else if (value === '%') {
//             currentInput += `(${currentInput})/100`;            
//         } else {
//             currentInput += value;
//         }
//         display.value = currentInput;
//     });
// });

// // backspace
// backSpace.addEventListener("click", ()=>{
//     currentInput = currentInput.slice(0,-1);
//     display.value = currentInput;
// })

// // clear 
// clear.addEventListener('click',()=>{
//     currentInput="";
//     display.value = currentInput;
// })

// // equal
// equal.addEventListener('click',() => {
//     try{
//        const result = new Function(`return ${currentInput}`)();
//         display.value = result;
//         currentInput = result.toString();
//     } 
//     catch{
//         display.value = "Error";
//         currentInput = "";
//     }
// });

// // decimal
// decimal.addEventListener('click',() => {
//     if (!currentInput.includes('.')){
//         currentInput += ".";
//         display.value = currentInput;
//     }
// })


// const display = document.getElementById("display") as HTMLInputElement;
// const equal = document.getElementById("equal") as HTMLElement;
// const clear = document.getElementById("clear") as HTMLElement;
// const backSpace = document.getElementById("backspace") as HTMLElement;
// const decimal = document.getElementById("decimal") as HTMLElement;
// const Buttons = document.querySelectorAll(".btn");

// let currentInput: string = "";

// // Button Clicking Handling
// Buttons.forEach(Button => {
//   Button.addEventListener("click", () => {
//     let value = (Button as HTMLButtonElement).textContent!;

//     if (value === '√') {
//       // Agar empty hai to direct sqrt
//       if (currentInput === "") {
//         currentInput = "Math.sqrt(";
//       } else {
//         currentInput = `Math.sqrt(${currentInput})`;
//       }
//     } 
//     else if (value === '%') {
//       // Sirf last number par percentage apply
//       currentInput += "/100";
//     } 
//     else {
//       currentInput += value;
//     }

//     display.value = currentInput;
//   });
// });

// // backspace
// backSpace.addEventListener("click", () => {
//   currentInput = currentInput.slice(0, -1);
//   display.value = currentInput;
// });

// // clear
// clear.addEventListener("click", () => {
//   currentInput = "";
//   display.value = currentInput;
// });

// // equal
// equal.addEventListener("click", () => {
//   try {
//     if (currentInput.trim() === "") {
//       display.value = "0";
//       return;
//     }
//     const result = new Function(`return ${currentInput}`)();
//     display.value = result;
//     currentInput = result.toString();
//   } catch {
//     display.value = "Error";
//     currentInput = "";
//   }
// });

// // decimal
// decimal.addEventListener("click", () => {
//   // last number ke andar hi ek decimal allow kare
//   const parts = currentInput.split(/[\+\-\*\/]/);
//   const lastNumber = parts[parts.length - 1];
//   if (!lastNumber.includes('.')) {
//     currentInput += ".";
//     display.value = currentInput;
//   }
// });
