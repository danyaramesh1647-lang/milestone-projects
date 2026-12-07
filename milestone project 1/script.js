// 1. Select HTML Elements

const form = document.getElementById("transaction-form");

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const transactionFilter = document.getElementById("transaction-filter");
const transactionList = document.getElementById("transaction-list");
const errorMessage = document.getElementById("error-message");

const totalIncomeElement = document.getElementById("total-income");
const totalExpensesElement = document.getElementById("total-expenses");
const balanceElement = document.getElementById("balance");


// 2. Load Transactions from localStorage

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];


// 3. Currency Formatter

const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(amount);
};


// 4. Save Transactions

const saveTransactions = () => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
};


// 5. Update Summary

const updateSummary = () => {

    const totalIncome = transactions
        .filter(transaction => transaction.type === "income")
        .reduce((total, transaction) => total + transaction.amount, 0);

    const totalExpenses = transactions
        .filter(transaction => transaction.type === "expense")
        .reduce((total, transaction) => total + transaction.amount, 0);

    const balance = totalIncome - totalExpenses;

    totalIncomeElement.textContent = formatCurrency(totalIncome);

    totalExpensesElement.textContent = formatCurrency(totalExpenses);

    balanceElement.textContent = formatCurrency(balance);
};


// 6. Display Transactions

function displayTransactions() {

    transactionList.innerHTML = "";

    const selectedFilter = transactionFilter.value;

    const filteredTransactions = transactions.filter(transaction => {

        if (selectedFilter === "all") {
            return true;
        }

        return transaction.type === selectedFilter;

    });


    // Empty State

    if (filteredTransactions.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.id = "empty-message";

        emptyMessage.textContent = transactions.length === 0
            ? "No transactions yet. Add your first transaction!"
            : "No transactions found.";

        transactionList.appendChild(emptyMessage);

        return;
    }


    // Display Each Transaction

    filteredTransactions.forEach(transaction => {

        const item = document.createElement("div");

        item.classList.add("transaction-item");


        // Transaction Details

        const details = document.createElement("div");

        details.classList.add("transaction-details");

        const description = document.createElement("strong");

        description.textContent = transaction.description;

        const categoryDate = document.createElement("small");

        categoryDate.textContent = `${transaction.category} | ${transaction.date}`;

        details.appendChild(description);

        details.appendChild(categoryDate);


        // Transaction Amount

        const amount = document.createElement("span");

        amount.textContent = formatCurrency(transaction.amount);

        amount.classList.add(transaction.type);


        // Delete Button

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.classList.add("delete-btn");

        deleteButton.addEventListener("click", () => {

            deleteTransaction(transaction.id);

        });


        // Add Elements to Transaction Item

        item.appendChild(details);

        item.appendChild(amount);

        item.appendChild(deleteButton);

        transactionList.appendChild(item);

    });

}


// 7. Add Transaction

form.addEventListener("submit", (event) => {

    event.preventDefault();

    const description = descriptionInput.value.trim();

    const amount = Number(amountInput.value);

    const type = typeInput.value;

    const category = categoryInput.value;

    const date = dateInput.value;


    // Form Validation

    if (!description || !amountInput.value || !category || !date) {

        errorMessage.textContent = "Please fill in all the fields.";

        return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {

        errorMessage.textContent = "Amount must be a positive number.";

        return;
    }


    errorMessage.textContent = "";


    // Create Transaction Object

    const transaction = {

        id: Date.now(),

        description,

        amount,

        type,

        category,

        date

    };


    // Add Transaction to Array

    transactions.push(transaction);


    // Save and Update

    saveTransactions();

    displayTransactions();

    updateSummary();

    form.reset();

});


// 8. Delete Transaction

const deleteTransaction = (id) => {

    transactions = transactions.filter(transaction => transaction.id !== id);

    saveTransactions();

    displayTransactions();

    updateSummary();

};


// 9. Filter Transactions

transactionFilter.addEventListener("change", displayTransactions);


// 10. Initial Display

displayTransactions();

updateSummary();