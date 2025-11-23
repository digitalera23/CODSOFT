// Get display element
const display = document.getElementById("display");
// Get all buttons
const buttons = document.querySelectorAll(".calculator-keys .btn");

// Variable to store current input
let currentInput = "";

// Loop over buttons and attach event listeners
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.getAttribute("data-value");

    // Use if-else to handle different button types
    if (value === "C") {
      // Clear display
      currentInput = "";
      display.value = "";
    } else if (value === "DEL") {
      // Delete last character
      currentInput = currentInput.slice(0, -1);
      display.value = currentInput;
    } else if (value === "=") {
      // Calculate result
      if (currentInput.trim() === "") return;

      try {
        // Use eval only in simple learning examples
        const result = eval(currentInput);
        display.value = result;
        currentInput = result.toString();
      } catch (error) {
        display.value = "Error";
        currentInput = "";
      }
    } else {
      // Append pressed number/operator
      currentInput += value;
      display.value = currentInput;
    }
  });
});
