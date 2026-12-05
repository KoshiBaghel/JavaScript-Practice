let nameInput = document.getElementById("name");
let amountInput = document.getElementById("amount");
let typeInput = document.getElementById("type");
let dateInput = document.getElementById("date");
let addBtn = document.getElementById("addBtn");
let transactionList = document.getElementById("transactionList");

addBtn.addEventListener("click", function(event){
    event.preventDefault();
    let name = nameInput.value;
    let amount = amountInput.value;
    let type = typeInput.value;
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
    deleteBtn.addEventListener("click", function() {
        row.remove();
    });
    transactionList.appendChild(row);
    nameInput.value = "";
    amountInput.value = "";
    typeInput.value = "";
    dateInput.value = "";
});
