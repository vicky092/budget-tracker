// // Get the expense form
// const expenseForm = document.getElementById("expenseForm");

// // Get the expense list
// const expenseList = document.getElementById("expenseList");

// // Listen for form submission
// expenseForm.addEventListener("submit", function(event) {

//     // Stop the page from refreshing
//     event.preventDefault();

//     // Get the values entered by the user
//     const expenseName = document.getElementById("expenseName").value;
//     const expenseAmount = document.getElementById("expenseAmount").value;
//     const expenseCategory = document.getElementById("expenseCategory").value;
//     const expenseDate = document.getElementById("expenseDate").value;

//     // Check if all fields are filled
//     if (
//         expenseName === "" ||
//         expenseAmount === "" ||
//         expenseCategory === "Select category" ||
//         expenseDate === ""
//     ) {
//         alert("Please fill in all the fields.");
//         return;
//     }

//     // Create a new expense
//     const expense = document.createElement("div");

//     expense.classList.add("expense");

//     expense.innerHTML = `
//         <div class="expense-left">

//             <span class="expense-icon ${expenseCategory.toLowerCase()}">
//                 💳
//             </span>

//             <div>
//                 <strong>${expenseName}</strong>
//                 <small>${expenseDate}</small>
//             </div>

//         </div>

//         <strong>₦${Number(expenseAmount).toLocaleString()}</strong>
//     `;

//     // Add the expense to the list
//     expenseList.appendChild(expense);

//     // Clear the form
//     expenseForm.reset();

//     // Show success message
//     alert("Expense added successfully!");
// });


// Get the expense form
const expenseForm = document.getElementById("expenseForm");

// Get the expense list
const expenseList = document.getElementById("expenseList");


// Get saved expenses from the browser
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];


// Display expenses when the page loads
displayExpenses();


// Add a new expense
expenseForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get values from the form
    const expenseName = document.getElementById("expenseName").value;
    const expenseAmount = document.getElementById("expenseAmount").value;
    const expenseCategory = document.getElementById("expenseCategory").value;
    const expenseDate = document.getElementById("expenseDate").value;


    // Check if fields are filled
    if (
        expenseName === "" ||
        expenseAmount === "" ||
        expenseCategory === "Select category" ||
        expenseDate === ""
    ) {
        alert("Please fill in all the fields.");
        return;
    }


    // Create an expense object
    const newExpense = {
        name: expenseName,
        amount: expenseAmount,
        category: expenseCategory,
        date: expenseDate
    };


    // Add the new expense to the array
    expenses.push(newExpense);


    // Save expenses in the browser
    localStorage.setItem("expenses", JSON.stringify(expenses));


    // Display the expenses
    displayExpenses();


    // Clear the form
    expenseForm.reset();

});


// Function to display expenses
function displayExpenses() {
    // Clear the current list
    expenseList.innerHTML = `
        <div class="section-heading">
            <div>
                <h3>Recent Expenses</h3>
                <p>Your latest recorded expenses.</p>
            </div>
            <a href="#">View all →</a>
        </div>
    `;

    // Display each expense
    expenses.forEach(function(expense, index) {
        const expenseItem = document.createElement("div");
        expenseItem.classList.add("expense");

        expenseItem.innerHTML = `
            <div class="expense-left">
                <span class="expense-icon ${expense.category.toLowerCase()}">
                    💳
                </span>

                <div>
                    <strong>${expense.name}</strong>
                    <small>${expense.date}</small>
                </div>
            </div>

            <div class="expense-right">
                <strong>₦${Number(expense.amount).toLocaleString()}</strong>
                <button class="delete-button" onclick="deleteExpense(${index})">
                    Delete
                </button>
            </div>
        `;

        expenseList.appendChild(expenseItem);
    });
}

function deleteExpense(index) {
    // Remove the expense from the array
    expenses.splice(index, 1);

    // Update localStorage
    localStorage.setItem("expenses", JSON.stringify(expenses));

    // Display the updated list
    displayExpenses();
}


const editBudget = document.getElementById("editBudget");
const budgetInput = document.getElementById("budgetInput");
const budgetAmount = document.getElementById("budgetAmount");

editBudget.addEventListener("click", function() {

    const newBudget = budgetInput.value;

    if (newBudget === "") {
        alert("Please enter a budget.");
        return;
    }

    budgetAmount.textContent = "₦" + Number(newBudget).toLocaleString();

    budgetInput.value = "";
});