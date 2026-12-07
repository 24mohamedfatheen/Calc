# Ex.06 Design of a Standard Calculator
## Date:7/12/2026

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :

### `index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Standard Calculator</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <main class="calculator" aria-label="Calculator">
        <div class="display">
            <div id="expression" class="expression"></div>
            <div id="result" class="result">0</div>
        </div>

        <div class="keys">
            <button type="button" class="key key-action" data-action="clear">C</button>
            <button type="button" class="key key-action" data-action="delete">DEL</button>
            <button type="button" class="key key-operation" data-value="÷">÷</button>
            <button type="button" class="key key-operation" data-value="×">×</button>

            <button type="button" class="key" data-value="7">7</button>
            <button type="button" class="key" data-value="8">8</button>
            <button type="button" class="key" data-value="9">9</button>
            <button type="button" class="key key-operation" data-value="-">−</button>

            <button type="button" class="key" data-value="4">4</button>
            <button type="button" class="key" data-value="5">5</button>
            <button type="button" class="key" data-value="6">6</button>
            <button type="button" class="key key-operation" data-value="+">+</button>

            <button type="button" class="key" data-value="1">1</button>
            <button type="button" class="key" data-value="2">2</button>
            <button type="button" class="key" data-value="3">3</button>
            <button type="button" class="key key-equals" data-action="equals">=</button>

            <button type="button" class="key key-zero" data-value="0">0</button>
            <button type="button" class="key" data-value=".">.</button>
        </div>
    </main>

    <script src="script.js"></script>
</body>
</html>
```

### `style.css`

```css
* {
    box-sizing: border-box;
}

body {
    min-height: 100vh;
    margin: 0;
    display: grid;
    place-items: center;
    background: #eef2f7;
    font-family: Arial, Helvetica, sans-serif;
}

.calculator {
    width: min(350px, calc(100% - 32px));
    padding: 18px;
    border-radius: 20px;
    background: #1e293b;
    box-shadow: 0 18px 40px rgba(15, 23, 42, 0.25);
}

.display {
    min-height: 120px;
    margin-bottom: 14px;
    padding: 18px;
    border-radius: 12px;
    background: #f8fafc;
    text-align: right;
    overflow: hidden;
}

.expression {
    min-height: 28px;
    color: #64748b;
    font-size: 18px;
    word-break: break-all;
}

.result {
    margin-top: 8px;
    color: #0f172a;
    font-size: 42px;
    font-weight: 700;
}

.keys {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
}

.key {
    height: 58px;
    border: 0;
    border-radius: 10px;
    background: #334155;
    color: #ffffff;
    font-size: 20px;
    font-weight: 700;
    cursor: pointer;
    transition: transform 0.1s ease, background 0.2s ease;
}

.key:hover {
    background: #475569;
}

.key:active {
    transform: scale(0.96);
}

.key-operation {
    background: #2563eb;
}

.key-action {
    background: #dc2626;
}

.key-equals {
    grid-row: span 2;
    height: 126px;
    background: #16a34a;
}

.key-zero {
    grid-column: span 2;
}
```

### `script.js`

```javascript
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

        if (numbers.some(Number.isNaN) ||
            numbers.length !== operators.length + 1) {
            throw new Error("Invalid operation");
        }

        for (let i = 0; i < operators.length;) {
            if (operators[i] === "×" || operators[i] === "÷") {
                const left = numbers[i];
                const right = numbers[i + 1];

                if (operators[i] === "÷" && right === 0) {
                    throw new Error("Cannot divide by zero");
                }

                numbers[i] = operators[i] === "×"
                    ? left * right
                    : left / right;
                numbers.splice(i + 1, 1);
                operators.splice(i, 1);
            } else {
                i++;
            }
        }

        let result = numbers[0];
        for (let i = 0; i < operators.length; i++) {
            result = operators[i] === "+"
                ? result + numbers[i + 1]
                : result - numbers[i + 1];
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
```

## OUTPUT:
![alt text](image.png)
## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
