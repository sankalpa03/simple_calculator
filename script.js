const calculator = {
    displayValue: '0',
    firstOperand: null,
    waitingForSecondOperand: false,
    operator: null,
};

function updateDisplay() {
    const display = document.querySelector('.calculator-screen');
    display.value = calculator.displayValue;
}

function inputDigit(digit) {
    const { displayValue, waitingForSecondOperand } = calculator;

    if (waitingForSecondOperand === true) {
        calculator.displayValue = digit;
        calculator.waitingForSecondOperand = false;
        clearActiveOperator(); // Clear active operator when a new digit is entered
    } else {
        calculator.displayValue = displayValue === '0' ? digit : displayValue + digit;
    }
}

function inputDecimal(dot) {
    if (calculator.waitingForSecondOperand === true) {
        calculator.displayValue = '0.';
        calculator.waitingForSecondOperand = false;
        clearActiveOperator(); // Clear active operator
        return;
    }

    if (!calculator.displayValue.includes(dot)) {
        calculator.displayValue += dot;
    }
}

function handleOperator(nextOperator) {
    const { firstOperand, displayValue, operator } = calculator;
    const inputValue = parseFloat(displayValue);

    // If there's an operator and we're waiting for the second operand,
    // it means the user clicked another operator. Update the operator
    // and highlight the new one.
    if (operator && calculator.waitingForSecondOperand) {
        calculator.operator = nextOperator;
        highlightActiveOperator(nextOperator); // Highlight the newly clicked operator
        return;
    }

    if (firstOperand === null) {
        calculator.firstOperand = inputValue;
    } else if (operator) {
        const result = performCalculation[operator](firstOperand, inputValue);

        calculator.displayValue = `${parseFloat(result.toFixed(7))}`;
        calculator.firstOperand = result;
    }

    calculator.waitingForSecondOperand = true;
    calculator.operator = nextOperator;
    highlightActiveOperator(nextOperator); // Highlight the clicked operator
}

const performCalculation = {
    '/': (firstOperand, secondOperand) => firstOperand / secondOperand,
    '*': (firstOperand, secondOperand) => firstOperand * secondOperand,
    '+': (firstOperand, secondOperand) => firstOperand + secondOperand,
    '-': (firstOperand, secondOperand) => firstOperand - secondOperand,
    '=': (firstOperand, secondOperand) => secondOperand
};

function resetCalculator() {
    calculator.displayValue = '0';
    calculator.firstOperand = null;
    calculator.waitingForSecondOperand = false;
    calculator.operator = null;
    clearActiveOperator(); // Clear active operator on AC
}

function backspace() {
    const { displayValue } = calculator;
    if (displayValue === '0' || calculator.waitingForSecondOperand) {
        return;
    }
    calculator.displayValue = displayValue.slice(0, -1);
    if (calculator.displayValue === '') {
        calculator.displayValue = '0';
    }
}

// NEW: Functions to handle active operator styling
function clearActiveOperator() {
    const activeOperators = document.querySelectorAll('.operator-active');
    activeOperators.forEach(op => op.classList.remove('operator-active'));
}

function highlightActiveOperator(operatorValue) {
    clearActiveOperator(); // Always clear previous active before setting new one
    const operatorButton = document.querySelector(`.operator[value="${operatorValue}"]`);
    if (operatorButton) {
        operatorButton.classList.add('operator-active');
    }
}


const keys = document.querySelector('.calculator-keys');
keys.addEventListener('click', (event) => {
    const { target } = event;

    if (!target.matches('button')) {
        return;
    }

    if (target.classList.contains('operator')) {
        // Ensure equals sign also clears the active state
        if (target.value === '=') {
            handleOperator(target.value);
            clearActiveOperator(); // Equals clears the active operator state
        } else {
            handleOperator(target.value);
        }
        updateDisplay();
        return;
    }

    if (target.classList.contains('decimal')) {
        inputDecimal(target.value);
        updateDisplay();
        return;
    }

    if (target.classList.contains('all-clear')) {
        resetCalculator();
        updateDisplay();
        return;
    }

    if (target.classList.contains('backspace')) {
        backspace();
        updateDisplay();
        return;
    }

    inputDigit(target.value);
    updateDisplay();
});

updateDisplay();