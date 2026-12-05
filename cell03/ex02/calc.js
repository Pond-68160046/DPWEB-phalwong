cat << 'EOF' > calc.js
setInterval(function () {
    alert("Please, use me...");
}, 30000);

document.getElementById("calcForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const leftVal = document.getElementById("leftMember").value.trim();
    const rightVal = document.getElementById("rightMember").value.trim();
    const operator = document.getElementById("operator").value;

    if (!/^\d+$/.test(leftVal) || !/^\d+$/.test(rightVal)) {
        alert("Error : (");
        return;
    }

    const left = parseInt(leftVal, 10);
    const right = parseInt(rightVal, 10);

    if ((operator === "/" || operator === "%") && right === 0) {
        alert("It's over 9000!");
        console.log("It's over 9000!");
        return;
    }

    let result;
    switch (operator) {
        case "+":
            result = left + right;
            break;
        case "-":
            result = left - right;
            break;
        case "*":
            result = left * right;
            break;
        case "/":
            result = left / right;
            break;
        case "%":
            result = left % right;
            break;
    }

    alert(result);
    console.log(result);
});
EOF
