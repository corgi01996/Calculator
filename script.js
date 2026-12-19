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
        if (secondNumber !== "") {
            calculate();
        }
        if (firstNumber === "") {
            return;
        }
        operator = button.textContent;
    })
})

const equals = document.querySelector(".equals");

equals.addEventListener("click", () => {
    if (firstNumber === "" || operator === null || secondNumber === "") {
        return;
    }
    calculate();
})

const clear = document.querySelector(".clear");

clear.addEventListener("click", () => {
    firstNumber = "";
    operator = null;
    secondNumber = "";
    resultShown = false;
    display.textContent = 0;
})

function calculate() {
    if (operator === "/" && Number(secondNumber) === 0) {
        firstNumber = "";
        operator = null;
        secondNumber = "";
        display.textContent = "Nice try, you can't divide by 0";
        return;
    }
    const result = operate(operator, Number(firstNumber), Number(secondNumber));
    display.textContent = Math.round(result * 100000) / 100000;

    firstNumber = result;
    operator = null;
    secondNumber = "";
    resultShown = true;
}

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