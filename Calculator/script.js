let resultDisplay = document.querySelector(".result");
let numberBtn = document.querySelectorAll(".btn");
let operatorBtn = document.querySelectorAll(".opBtn");
let clearBtn = document.querySelector(".clearBtn");
let deleteBtn = document.querySelector(".deleteBtn");
let equalBtn = document.querySelector(".equalBtn");

let firstVar;
let operator;
numberBtn.forEach(function(button){
    button.addEventListener("click", function(){
        if(resultDisplay.textContent === "0"){
            resultDisplay.textContent = button.textContent;
        }else{
            resultDisplay.textContent += button.textContent;
        }
    });
});
operatorBtn.forEach(function(btn){
    btn.addEventListener("click", function(){
        firstVar = Number(resultDisplay.textContent);
        operator = btn.textContent;
        resultDisplay.textContent = "0";
    });
});
equalBtn.addEventListener("click", function(){
    let secondVar = Number(resultDisplay.textContent);
    if(operator === "+"){
        resultDisplay.textContent = firstVar + secondVar;
    }else if(operator === "-"){
        resultDisplay.textContent = firstVar - secondVar;
    }else if(operator === "*"){
        resultDisplay.textContent = firstVar * secondVar;
    }else if(operator === "÷"){
        resultDisplay.textContent = firstVar / secondVar;
    }else if(operator === "%"){
        resultDisplay.textContent = firstVar % secondVar;
    }else{
        resultDisplay.textContent = "Error";
    }
});
clearBtn.addEventListener("click", function(){
    resultDisplay.textContent = "0";
});
deleteBtn.addEventListener("click", function(){
    let currentValue = resultDisplay.textContent.trim();
    resultDisplay.textContent = currentValue.slice(0, -1);
    if(resultDisplay.textContent === ""){
        resultDisplay.textContent = "0";
    }
});
