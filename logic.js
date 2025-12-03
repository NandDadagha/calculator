const number = document.querySelectorAll(".number");
const clear = document.querySelector("#clear");
const display = document.querySelector(".display");
const btn_container = document.querySelector(".btn-container");
const operator = document.querySelectorAll(".op");
const equal = document.querySelector("#equal");

let num1 = null;
let num2 = null;
let op = null;
let secondNumberFlag = false;

let add = (a, b) => a + b;
let subtract = (a , b) => a - b;
let multiply = (a, b) => a * b;
let divide = (a, b) => {
    if(b === 0) return "INVALID";
    return a / b;
}

function operation(num1, num2, op) {
    switch (op) {
        case '+': return add(num1, num2);
        case '-': return subtract(num1, num2);
        case '*': return multiply(num1, num2);
        case '/': return divide(num1, num2);
        default: return num2;
    }
}

operator.forEach(operate => {
    operate.addEventListener("click", () => {
        operator.forEach(other => other.classList.remove('active'));
        operate.classList.add('active');

        num1 = parseFloat(display.textContent);
        op = operate.textContent;

        secondNumberFlag = true;
    })
});

btn_container.addEventListener("click", (e) => {
    if(!e.target.classList.contains("number")) return;
    
    const key = e.target.textContent;

    if(secondNumberFlag) {
        display.textContent = key;
        secondNumberFlag = false;
    } else {
        if(display.textContent === "0") {
            display.textContent = key;
        }
        else {
            display.textContent += key;
        }
    }

})

equal.addEventListener("click", () => {
    if(op === null || num1 === null) return;

    num2 = parseFloat(display.textContent);
    let result = operation(num1, num2, op);
    
    display.textContent = result;
    
    operator.forEach(op => op.classList.remove('active'))
    op = null;
})
clear.addEventListener("click", () => {
    display.textContent = "0";
    operator.forEach(op => op.classList.remove('active'));
    op = null;
    num1 = null;
    num2 = null;
    secondNumberFlag = false;
});