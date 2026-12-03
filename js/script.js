// const expenseForm = document.getElementById("expenseForm");
// const expenseList = document.getElementById("expenseList");


// // Only run this code if we are on the Expenses page
// if (expenseForm && expenseList) {

//     // Get saved expenses from the browser
//     let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

//     // Display expenses when the page loads
//     displayExpenses();


//     // Add a new expense
//     expenseForm.addEventListener("submit", function(event) {

//         event.preventDefault();

//         // Get values from the form
//         const expenseName = document.getElementById("expenseName").value;
//         const expenseAmount = document.getElementById("expenseAmount").value;
//         const expenseCategory = document.getElementById("expenseCategory").value;
//         const expenseDate = document.getElementById("expenseDate").value;


//         // Check if fields are filled
//         if (
//             expenseName === "" ||
//             expenseAmount === "" ||
//             expenseCategory === "Select category" ||
//             expenseDate === ""
//         ) {
//             alert("Please fill in all the fields.");
//             return;
//         }


//         // Create an expense object
//         const newExpense = {
//             name: expenseName,
//             amount: expenseAmount,
//             category: expenseCategory,
//             date: expenseDate
//         };


//         // Add the new expense to the array
//         expenses.push(newExpense);

//         // Save expenses in the browser
//         localStorage.setItem("expenses", JSON.stringify(expenses));

//         // Display the expenses
//         displayExpenses();

//         // Clear the form
//         expenseForm.reset();

//     });


//     // Function to display expenses
//     function displayExpenses() {

//         expenseList.innerHTML = `
//             <div class="section-heading">
//                 <div>
//                     <h3>Recent Expenses</h3>
//                     <p>Your latest recorded expenses.</p>
//                 </div>
//                 <a href="#">View all →</a>
//             </div>
//         `;


//         expenses.forEach(function(expense, index) {

//             const expenseItem = document.createElement("div");

//             expenseItem.classList.add("expense");


//             expenseItem.innerHTML = `
//                 <div class="expense-left">

//                     <span class="expense-icon ${expense.category.toLowerCase()}">
//                         💳
//                     </span>

//                     <div>
//                         <strong>${expense.name}</strong>
//                         <small>${expense.date}</small>
//                     </div>

//                 </div>

//                 <div class="expense-right">

//                     <strong>₦${Number(expense.amount).toLocaleString()}</strong>

//                     <button class="delete-button" onclick="deleteExpense(${index})">
//                         Delete
//                     </button>

//                 </div>
//             `;


//             expenseList.appendChild(expenseItem);

//         });

//     }


//     // Delete an expense
//     function deleteExpense(index) {

//         expenses.splice(index, 1);

//         localStorage.setItem("expenses", JSON.stringify(expenses));

//         displayExpenses();

//     }

// }


// // Add a new expense
// expenseForm.addEventListener("submit", function(event) {

//     event.preventDefault();

//     // Get values from the form
//     const expenseName = document.getElementById("expenseName").value;
//     const expenseAmount = document.getElementById("expenseAmount").value;
//     const expenseCategory = document.getElementById("expenseCategory").value;
//     const expenseDate = document.getElementById("expenseDate").value;


//     // Check if fields are filled
//     if (
//         expenseName === "" ||
//         expenseAmount === "" ||
//         expenseCategory === "Select category" ||
//         expenseDate === ""
//     ) {
//         alert("Please fill in all the fields.");
//         return;
//     }


//     // Create an expense object
//     const newExpense = {
//         name: expenseName,
//         amount: expenseAmount,
//         category: expenseCategory,
//         date: expenseDate
//     };


//     // Add the new expense to the array
//     expenses.push(newExpense);


//     // Save expenses in the browser
//     localStorage.setItem("expenses", JSON.stringify(expenses));


//     // Display the expenses
//     displayExpenses();


//     // Clear the form
//     expenseForm.reset();

// });


// // Function to display expenses
// function displayExpenses() {
//     // Clear the current list
//     expenseList.innerHTML = `
//         <div class="section-heading">
//             <div>
//                 <h3>Recent Expenses</h3>
//                 <p>Your latest recorded expenses.</p>
//             </div>
//             <a href="#">View all →</a>
//         </div>
//     `;

//     // Display each expense
//     expenses.forEach(function(expense, index) {
//         const expenseItem = document.createElement("div");
//         expenseItem.classList.add("expense");

//         expenseItem.innerHTML = `
//             <div class="expense-left">
//                 <span class="expense-icon ${expense.category.toLowerCase()}">
//                     💳
//                 </span>

//                 <div>
//                     <strong>${expense.name}</strong>
//                     <small>${expense.date}</small>
//                 </div>
//             </div>

//             <div class="expense-right">
//                 <strong>₦${Number(expense.amount).toLocaleString()}</strong>
//                 <button class="delete-button" onclick="deleteExpense(${index})">
//                     Delete
//                 </button>
//             </div>
//         `;

//         expenseList.appendChild(expenseItem);
//     });
// }

// function deleteExpense(index) {
//     // Remove the expense from the array
//     expenses.splice(index, 1);

//     // Update localStorage
//     localStorage.setItem("expenses", JSON.stringify(expenses));

//     // Display the updated list
//     displayExpenses();
// }


// const editBudget = document.getElementById("editBudget");
// const budgetInput = document.getElementById("budgetInput");
// const budgetAmount = document.getElementById("budgetAmount");

// editBudget.addEventListener("click", function() {

//     const newBudget = budgetInput.value;

//     if (newBudget === "") {
//         alert("Please enter a budget.");
//         return;
//     }

//     budgetAmount.textContent = "₦" + Number(newBudget).toLocaleString();

//     budgetInput.value = "";
// });




// ==============================
// EXPENSES
// ==============================

const expenseForm = document.getElementById("expenseForm");
const expenseList = document.getElementById("expenseList");


// Check if we are on the Expenses page
if (expenseForm && expenseList) {

    // Get saved expenses
    let expenses = JSON.parse(localStorage.getItem("expenses")) || [];


    // Display saved expenses
    displayExpenses();


    // Add expense
    expenseForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const expenseName = document.getElementById("expenseName").value;
        const expenseAmount = document.getElementById("expenseAmount").value;
        const expenseCategory = document.getElementById("expenseCategory").value;
        const expenseDate = document.getElementById("expenseDate").value;


        // Check fields
        if (
            expenseName === "" ||
            expenseAmount === "" ||
            expenseCategory === "Select category" ||
            expenseDate === ""
        ) {
            alert("Please fill in all the fields.");
            return;
        }


        // Create expense
        const newExpense = {
            name: expenseName,
            amount: expenseAmount,
            category: expenseCategory,
            date: expenseDate
        };


        // Add expense
        expenses.push(newExpense);


        // Save expense
        localStorage.setItem("expenses", JSON.stringify(expenses));


        // Display expenses
        displayExpenses();


        // Clear form
        expenseForm.reset();

    });


    // Display expenses
    function displayExpenses() {

        expenseList.innerHTML = `
            <div class="section-heading">
                <div>
                    <h3>Recent Expenses</h3>
                    <p>Your latest recorded expenses.</p>
                </div>

                <a href="#">View all →</a>
            </div>
        `;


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

                    <strong>
                        ₦${Number(expense.amount).toLocaleString()}
                    </strong>

                    <button
                        class="delete-button"
                        onclick="deleteExpense(${index})">
                        Delete
                    </button>

                </div>
            `;


            expenseList.appendChild(expenseItem);

        });

    }


    // Delete expense
    window.deleteExpense = function(index) {

        expenses.splice(index, 1);

        localStorage.setItem("expenses", JSON.stringify(expenses));

        displayExpenses();

    };

}


// ==============================
// BUDGET
// ==============================

const editBudget = document.getElementById("editBudget");
const budgetInput = document.getElementById("budgetInput");
const budgetAmount = document.getElementById("budgetAmount");


if (editBudget && budgetInput && budgetAmount) {

    // Get saved budget
    let budget = localStorage.getItem("budget") || 100000;

    // Show saved budget when page loads
    budgetAmount.textContent =
        "₦" + Number(budget).toLocaleString();


    // Edit budget
    editBudget.addEventListener("click", function() {

        const newBudget = budgetInput.value;


        if (newBudget === "") {

            alert("Please enter a budget.");

            return;
        }


        // Save the new budget
        localStorage.setItem("budget", newBudget);


        // Display the new budget
        budgetAmount.textContent =
            "₦" + Number(newBudget).toLocaleString();


        // Clear input
        budgetInput.value = "";

    });

}