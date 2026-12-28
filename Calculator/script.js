let resultDisplay = document.querySelector(".result");
let numberBtn = document.querySelectorAll(".btn");
let operatorBtn = document.querySelectorAll(".opBtn");
let clearBtn = document.querySelector(".clearBtn");
let deleteBtn = document.querySelector(".deleteBtn");
let equalBtn = document.querySelector(".equalBtn");

let expression = "";

numberBtn.forEach(function(button){
    button.addEventListener("click", function(){
        expression += button.textContent;
        resultDisplay.textContent = expression;
    });
});
operatorBtn.forEach(function(btn){
    btn.addEventListener("click", function(){
        expression += " " + btn.textContent + " ";
        resultDisplay.textContent = expression;
    });
});
equalBtn.addEventListener("click", function(){
    let finalExpression = expression.replaceAll("×", "*").replaceAll("÷", "/");
    let result = Function('"use strict"; return (' + finalExpression + ')')();
    resultDisplay.textContent = result;
    expression = String(result);
});
clearBtn.addEventListener("click", function(){
    expression = "";
    resultDisplay.textContent = "0";
});
deleteBtn.addEventListener("click", function(){
    expression = expression.slice(0, -1);
    resultDisplay.textContent = expression || "0";
});
