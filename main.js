
const display = document.getElementById("display");
const OPERATORS = new Set(["+", "-", "*", "/", "%"]);

function appendValue(value) {
    if (display.value === "Error") {
        display.value = "";
    }

    const lastChar = display.value.slice(-1);

    // Prevent consecutive operators (except unary minus after nothing or an operator)
    if (OPERATORS.has(value)) {
        if (display.value === "" && value !== "-") {
            return;
        }
        if (OPERATORS.has(lastChar)) {
            if (value === "-" && lastChar !== "-") {
                display.value += value;
                return;
            }
            const withoutTrailingOps = display.value.replace(/[+\-*/%]+$/, "");
            if (withoutTrailingOps !== "") {
                display.value = withoutTrailingOps + value;
            }
            return;
        }
    }

    // Prevent multiple decimal points in the same number segment
    if (value === ".") {
        const currentNumber = display.value.split(/[+\-*/%]/).pop();
        if (currentNumber.includes(".")) {
            return;
        }
        if (currentNumber === "") {
            display.value += "0";
        }
    }

    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    if (display.value === "Error") {
        display.value = "";
        return;
    }
    display.value = display.value.slice(0, -1);
}

function calculate() {
    const expression = display.value.trim();
    if (!expression || expression === "Error") {
        return;
    }

    try {
        if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
            throw new Error("Invalid input");
        }

        const result = Function('"use strict"; return (' + expression + ")")();

        if (typeof result !== "number" || !Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        display.value = String(Number(result.toPrecision(12)));
    } catch {
        display.value = "Error";
    }
}

document.addEventListener("keydown", (event) => {
    const { key } = event;

    if (/^[0-9+\-*/%.()]$/.test(key)) {
        event.preventDefault();
        appendValue(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    } else if (key === "Backspace") {
        event.preventDefault();
        deleteLast();
    } else if (key === "Escape" || key === "Delete") {
        event.preventDefault();
        clearDisplay();
    }
});


      

