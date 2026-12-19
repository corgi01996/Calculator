let firstNumber = "";
let operator = null;
let secondNumber = "";
let resultShown = false;

const display = document.querySelector(".display");
const digit = document.querySelectorAll(".digit");

digit.forEach((button) => {
    button.addEventListener("click", () => {
        if (operator === null) {
            if (resultShown) {
                firstNumber = "";
                resultShown = false;
            }
            firstNumber += button.textContent;
            display.textContent = firstNumber;
        }
        else {
            secondNumber += button.textContent;
            display.textContent = secondNumber;
        }
    })
})

const operators = document.querySelectorAll(".operator");

operators.forEach((button) => {
    button.addEventListener("click", () => {
        operator = button.textContent;
    })
})

const equals = document.querySelector(".equals");

equals.addEventListener("click", () => {
    if (firstNumber === "" || operator === null || secondNumber === "") {
        return;
    }
    const result = operate(operator, Number(firstNumber), Number(secondNumber));
    display.textContent = result;

    firstNumber = result;
    operator = null;
    secondNumber = "";
    resultShown = true;
})

const clear = document.querySelector(".clear");

clear.addEventListener("click", () => {
    firstNumber = "";
    operator = null;
    secondNumber = "";
    display.textContent = 0;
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