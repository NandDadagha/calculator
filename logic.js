let add = function (num1, num2) {
    return num1 + num2;
}

let subtract = function (num1, num2) {
    return num1 - num2;
}

let multiply = function (num1, num2) {
    return num1 * num2;
}

let divide = function (num1, num2) {
    if (num2 == 0) return "INVALID";
    return num1 / num2;
}

function operate() {
    let num1 = parseInt(prompt("Enter 1st number:"));
    let op = prompt("Enter Operator: ");
    let num2 = parseInt(prompt("Enter 2nd number:"));
    switch (op) {
        case '+':
            alert(add(num1, num2));
            break;
        case '-':
            alert(subtract(num1, num2));
            break;
        case '*':
            alert(multiply(num1, num2));
            break;
        case '/':
            alert(divide(num1, num2));
            break;
        default:
            alert("Invalid Operator!");
    }
}