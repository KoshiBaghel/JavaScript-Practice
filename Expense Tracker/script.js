let nameInput = document.getElementById("name");
let amountInput = document.getElementById("amount");
let typeInput = document.getElementById("type");
let dateInput = document.getElementById("date");
let addBtn = document.getElementById("addBtn");
let transactionList = document.getElementById("transactionList");
let balanceAmount = document.getElementById("balanceAmount");
let incomeAmount = document.getElementById("incomeAmount");
let expenseAmount = document.getElementById("expenseAmount");

let income = 0;
let expense = 0;

addBtn.addEventListener("click", function(event){
    event.preventDefault();
    let name = nameInput.value;
    let amount = amountInput.value;
    let type = typeInput.value;
        if (type === "Income"){
            income = income + Number(amount);
        }
        incomeAmount.textContent = income;
        if (type === "Expense"){
            expense = expense + Number(amount);
        }
        expenseAmount.textContent = expense;
    let balance = income - expense;
    balanceAmount.textContent = balance;
    let date = dateInput.value;

    let row = document.createElement("tr");
    let nameCell = document.createElement("td");
    let amountCell = document.createElement("td");
    let typeCell = document.createElement("td");
    let dateCell = document.createElement("td");

    dateCell.textContent = date;
    nameCell.textContent = name;
    typeCell.textContent = type;
    amountCell.textContent = amount;

    row.appendChild(dateCell);
    row.appendChild(nameCell);
    row.appendChild(typeCell);
    row.appendChild(amountCell);

    let actionCell = document.createElement("td");
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    actionCell.appendChild(deleteBtn);
    row.appendChild(actionCell);
    deleteBtn.addEventListener("click", function(){
        if (type === "Income"){
            income = income - Number(amount);
            incomeAmount.textContent = income;
        }
        if (type === "Expense"){
            expense = expense - Number(amount);
            expenseAmount.textContent = expense;
        }
        let balance = income - expense;
        balanceAmount.textContent = balance;
        row.remove();
    });
    transactionList.appendChild(row);
    nameInput.value = "";
    amountInput.value = "";
    typeInput.value = "";
    dateInput.value = "";
});
