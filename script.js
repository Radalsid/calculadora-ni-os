class Calculator {
    constructor() {
        this.previousOperand = '';
        this.currentOperand = '0';
        this.operation = undefined;
        this.funMessages = [
            '¡Excelente trabajo! 🌟',
            '¡Eres un genio de las matemáticas! 🧮',
            '¡Sigue así! 🎉',
            '¡Increíble cálculo! ⭐',
            '¡Matemáticas divertidas! 🎯',
            '¡Perfecto! 🌈',
            '¡Muy bien hecho! 🎊',
            '¡Eres brillante! 💫'
        ];
    }

    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.updateDisplay();
        this.showFunMessage('¡Empezamos de nuevo! 🚀');
    }

    delete() {
        if (this.currentOperand === '0') return;
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
        if (this.currentOperand === '') this.currentOperand = '0';
        this.updateDisplay();
    }

    appendNumber(number) {
        if (number === '.' && this.currentOperand.includes('.')) return;
        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number.toString();
        } else {
            this.currentOperand = this.currentOperand.toString() + number.toString();
        }
        this.updateDisplay();
    }

    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
        this.updateDisplay();
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        if (isNaN(prev) || isNaN(current)) return;

        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '×':
                computation = prev * current;
                break;
            case '÷':
                if (current === 0) {
                    this.showFunMessage('¡Ups! No podemos dividir por cero 😅');
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }

        this.currentOperand = computation;
        this.operation = undefined;
        this.previousOperand = '';
        this.updateDisplay();
        this.showRandomFunMessage();
    }

    getDisplayNumber(number) {
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        let integerDisplay;
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('es', {
                maximumFractionDigits: 0
            });
        }
        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    updateDisplay() {
        document.getElementById('current-operand').textContent = this.getDisplayNumber(this.currentOperand);
        if (this.operation != null) {
            document.getElementById('previous-operand').textContent = 
                `${this.getDisplayNumber(this.previousOperand)} ${this.operation}`;
        } else {
            document.getElementById('previous-operand').textContent = '';
        }
    }

    showFunMessage(message) {
        const funMessageElement = document.getElementById('fun-message');
        funMessageElement.textContent = message;
        funMessageElement.style.animation = 'none';
        setTimeout(() => {
            funMessageElement.style.animation = 'bounce 2s infinite';
        }, 10);
    }

    showRandomFunMessage() {
        const randomMessage = this.funMessages[Math.floor(Math.random() * this.funMessages.length)];
        this.showFunMessage(randomMessage);
    }
}

const calculator = new Calculator();

// Funciones globales para los botones
function appendNumber(number) {
    calculator.appendNumber(number);
}

function chooseOperation(operation) {
    calculator.chooseOperation(operation);
}

function compute() {
    calculator.compute();
}

function clearAll() {
    calculator.clear();
}

function deleteLast() {
    calculator.delete();
}

function appendDecimal() {
    calculator.appendNumber('.');
}

// Efectos de sonido simulados (vibración en dispositivos móviles)
function addButtonEffects() {
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            // Efecto de vibración en dispositivos móviles
            if (navigator.vibrate) {
                navigator.vibrate(50);
            }
            
            // Efecto visual adicional
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
                button.style.transform = '';
            }, 100);
        });
    });
}

// Inicializar efectos cuando se carga la página
document.addEventListener('DOMContentLoaded', () => {
    addButtonEffects();
    calculator.updateDisplay();
});

// Soporte para teclado
document.addEventListener('keydown', (event) => {
    if (event.key >= '0' && event.key <= '9') {
        appendNumber(event.key);
    } else if (event.key === '.') {
        appendDecimal();
    } else if (event.key === '+') {
        chooseOperation('+');
    } else if (event.key === '-') {
        chooseOperation('-');
    } else if (event.key === '*') {
        chooseOperation('×');
    } else if (event.key === '/') {
        chooseOperation('÷');
    } else if (event.key === 'Enter' || event.key === '=') {
        compute();
    } else if (event.key === 'Backspace') {
        deleteLast();
    } else if (event.key === 'Escape') {
        clearAll();
    }
}); 