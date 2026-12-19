let firstNumber = "";
let operator;
let secondNumber = "";

const display = document.querySelector(".display")
const digit = document.querySelectorAll(".digit");

digit.forEach((button) => {
    button.addEventListener("click", () => {
        firstNumber += button.textContent;
        display.textContent = firstNumber;
    })
})

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

function operate(operator, a, b) {
    if (operator === "+") {
        return add(a, b);
    }
    else if (operator === "-") {
        return subtract(a, b);
    }
    else if (operator === "*") {
        return multiply(a, b);
    }
    else if (operator === "/") {
        return divide(a, b);
    }
    else {
        return null;
    }
}