const expressionElement = document.getElementById("expression");
const resultElement = document.getElementById("result");
const keys = document.querySelector(".keys");

let expression = "";
let calculated = false;

function updateDisplay() {
    expressionElement.textContent = expression;
    if (!expression) {
        resultElement.textContent = "0";
    }
}

function canAddOperator() {
    return expression !== "" &&
        !["+", "-", "×", "÷"].includes(expression.slice(-1));
}

function addValue(value) {
    if (calculated) {
        expression = "";
        calculated = false;
    }

    if (["+", "-", "×", "÷"].includes(value)) {
        if (!canAddOperator()) {
            return;
        }
    }

    if (value === ".") {
        const currentNumber = expression.split(/[+\-×÷]/).pop();
        if (currentNumber.includes(".") || expression === "") {
            return;
        }
    }

    expression += value;
    updateDisplay();
}

function clearCalculator() {
    expression = "";
    calculated = false;
    expressionElement.textContent = "";
    resultElement.textContent = "0";
}

function deleteLast() {
    if (calculated) {
        clearCalculator();
        return;
    }
    expression = expression.slice(0, -1);
    updateDisplay();
}

function calculate() {
    if (!expression || !canAddOperator()) {
        return;
    }

    try {
        const tokens = expression.match(/(\d+\.?\d*|[+\-×÷])/g);
        if (!tokens) {
            throw new Error("Invalid operation");
        }

        let numbers = [];
        let operators = [];

        numbers.push(Number(tokens[0]));

        for (let i = 1; i < tokens.length; i += 2) {
            operators.push(tokens[i]);
            numbers.push(Number(tokens[i + 1]));
        }

        if (numbers.some(Number.isNaN) || numbers.length !== operators.length + 1) {
            throw new Error("Invalid operation");
        }

        for (let i = 0; i < operators.length;) {
            if (operators[i] === "×" || operators[i] === "÷") {
                const left = numbers[i];
                const right = numbers[i + 1];

                if (operators[i] === "÷" && right === 0) {
                    throw new Error("Cannot divide by zero");
                }

                numbers[i] = operators[i] === "×" ? left * right : left / right;
                numbers.splice(i + 1, 1);
                operators.splice(i, 1);
            } else {
                i++;
            }
        }

        let result = numbers[0];
        for (let i = 0; i < operators.length; i++) {
            result = operators[i] === "+" ? result + numbers[i + 1] : result - numbers[i + 1];
        }

        result = Number.parseFloat(result.toFixed(10));
        expressionElement.textContent = `${expression} =`;
        resultElement.textContent = String(result);
        expression = String(result);
        calculated = true;
    } catch (error) {
        resultElement.textContent = error.message;
        expressionElement.textContent = expression;
    }
}

keys.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;

    if (button.dataset.value) {
        addValue(button.dataset.value);
    } else if (button.dataset.action === "clear") {
        clearCalculator();
    } else if (button.dataset.action === "delete") {
        deleteLast();
    } else if (button.dataset.action === "equals") {
        calculate();
    }
});

document.addEventListener("keydown", (event) => {
    if (/^[0-9.]$/.test(event.key)) {
        addValue(event.key);
    } else if (["+", "-"].includes(event.key)) {
        addValue(event.key);
    } else if (event.key === "*") {
        addValue("×");
    } else if (event.key === "/") {
        event.preventDefault();
        addValue("÷");
    } else if (event.key === "Enter" || event.key === "=") {
        calculate();
    } else if (event.key === "Backspace") {
        deleteLast();
    } else if (event.key === "Escape") {
        clearCalculator();
    }
});
