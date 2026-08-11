let display = document.getElementById("display");

// Add numbers and operators to display
function appendValue(value) {

    if (display.value === "0") {
        display.value = value;
    } else {
        display.value += value;
    }
}

// Clear calculator
function clearDisplay() {
    display.value = "0";
}

// Delete last character
function deleteLast() {

    if (display.value.length === 1) {
        display.value = "0";
    } else {
        display.value = display.value.slice(0, -1);
    }
}

// Calculate result
function calculate() {

    try {

        let expression = display.value;

        // Calculate the expression
        let result = eval(expression);

        display.value = result;

    } catch (error) {

        display.value = "Error";

    }
}