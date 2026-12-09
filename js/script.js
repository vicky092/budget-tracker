// ==============================
// DASHBOARD
// ==============================

const budgetAmount = document.getElementById("budgetAmount");
const spentAmount = document.getElementById("spentAmount");
const remainingAmount = document.getElementById("remainingAmount");
const percentageUsed = document.getElementById("percentageUsed");

const dashboardSpent =
    document.getElementById("dashboardSpent");

const dashboardBalance =
    document.getElementById("dashboardBalance");

const dashboardPercentage =
    document.getElementById("dashboardPercentage");


// ==============================
// EXPENSES PAGE
// ==============================

const expenseForm = document.getElementById("expenseForm");
const expenseList = document.getElementById("expenseList");

if (expenseForm && expenseList) {

    let expenses =
        JSON.parse(localStorage.getItem("expenses")) || [];


    displayExpenses();


    // Add expense
    expenseForm.addEventListener("submit", function(event) {

        event.preventDefault();


        const expenseName =
            document.getElementById("expenseName").value;

        const expenseAmount =
            document.getElementById("expenseAmount").value;

        const expenseCategory =
            document.getElementById("expenseCategory").value;

        const expenseDate =
            document.getElementById("expenseDate").value;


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


        // Save expenses
        localStorage.setItem(
            "expenses",
            JSON.stringify(expenses)
        );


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

            const expenseItem =
                document.createElement("div");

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


        localStorage.setItem(
            "expenses",
            JSON.stringify(expenses)
        );


        displayExpenses();

    };

}


// ==============================
// BUDGET PAGE
// ==============================

const editBudget = document.getElementById("editBudget");
const budgetInput = document.getElementById("budgetInput");

if (editBudget && budgetInput) {

    let budget =
        Number(localStorage.getItem("budget")) || 100000;


    // Show saved budget
    if (budgetAmount) {

        budgetAmount.textContent =
            "₦" + budget.toLocaleString();

    }


    // Edit budget
    editBudget.addEventListener("click", function() {

        const newBudget =
            Number(budgetInput.value);


        // Check if budget is valid
        if (!budgetInput.value || newBudget <= 0) {

            alert("Please enter a valid budget.");

            return;
        }


        // Save budget
        localStorage.setItem(
            "budget",
            newBudget
        );


        // Display new budget
        if (budgetAmount) {

            budgetAmount.textContent =
                "₦" + newBudget.toLocaleString();

        }


        // Clear input
        budgetInput.value = "";


        // Update calculations immediately
        updateCalculations();

    });

}


// ==============================
// CALCULATIONS
// ==============================

function updateCalculations() {

    // Get saved expenses
    const savedExpenses =
        JSON.parse(localStorage.getItem("expenses")) || [];


    // Get saved budget
    const budget =
        Number(localStorage.getItem("budget")) || 100000;


    // Calculate total spent
    let totalSpent = 0;


    savedExpenses.forEach(function(expense) {

        totalSpent += Number(expense.amount);

    });


    // Calculate remaining
    const remaining =
        budget - totalSpent;


    // Calculate percentage
    let percentage =
        (totalSpent / budget) * 100;


    // Don't allow percentage above 100%
    if (percentage > 100) {

        percentage = 100;

    }


    // Budget page
    if (budgetAmount) {

        budgetAmount.textContent =
            "₦" + budget.toLocaleString();

    }


    if (spentAmount) {

        spentAmount.textContent =
            "₦" + totalSpent.toLocaleString();

    }


    if (remainingAmount) {

        remainingAmount.textContent =
            "₦" + remaining.toLocaleString();

    }


    if (percentageUsed) {

        percentageUsed.textContent =
            percentage.toFixed(1) + "%";

    }


    // Dashboard
    if (dashboardSpent) {

        dashboardSpent.textContent =
            "₦" + totalSpent.toLocaleString();

    }


    if (dashboardBalance) {

        dashboardBalance.textContent =
            "₦" + remaining.toLocaleString();

    }


    if (dashboardPercentage) {

        dashboardPercentage.textContent =
            percentage.toFixed(1) + "%";

    }

}


// Run calculations when page loads
updateCalculations();


// ==============================
// DASHBOARD UPDATES
// ==============================

function updateDashboard() {

    const savedExpenses =
        JSON.parse(localStorage.getItem("expenses")) || [];

    const budget =
        Number(localStorage.getItem("budget")) || 100000;


    // Calculate total spent
    let totalSpent = 0;

    savedExpenses.forEach(function(expense) {

        totalSpent += Number(expense.amount);

    });


    // Calculate percentage
    let percentage = 0;

    if (budget > 0) {

        percentage = (totalSpent / budget) * 100;

    }

    if (percentage > 100) {

        percentage = 100;

    }


    // Dashboard budget text
    const dashboardBudgetText =
        document.getElementById("dashboardBudgetText");

    if (dashboardBudgetText) {

        dashboardBudgetText.textContent =
            "₦" +
            totalSpent.toLocaleString() +
            " of ₦" +
            budget.toLocaleString() +
            " spent";

    }


    // Dashboard percentage
    const dashboardPercentage =
        document.getElementById("dashboardPercentage");

    if (dashboardPercentage) {

        dashboardPercentage.textContent =
            percentage.toFixed(1) + "%";

    }


    // Progress bar
    const dashboardProgress =
        document.getElementById("dashboardProgress");

    if (dashboardProgress) {

        dashboardProgress.style.width =
            percentage + "%";

    }


    // Recent expenses
    const dashboardExpenseList =
        document.getElementById("dashboardExpenseList");

    if (dashboardExpenseList) {

        dashboardExpenseList.innerHTML = "";


        // Show latest 5 expenses
        const recentExpenses =
            savedExpenses.slice(-4).reverse();


        if (recentExpenses.length === 0) {

            dashboardExpenseList.innerHTML = `
                <p class="no-expenses">
                    No expenses recorded yet.
                </p>
            `;

        }


        recentExpenses.forEach(function(expense) {

            const expenseItem =
                document.createElement("div");

            expenseItem.classList.add("expense");


            expenseItem.innerHTML = `
                <div class="expense-left">

                    <span class="expense-icon">
                        ${getExpenseIcon(expense.category)}
                    </span>

                    <div>
                        <strong>${expense.name}</strong>
                        <small>${expense.date}</small>
                    </div>

                </div>

                <strong>
                    ₦${Number(expense.amount).toLocaleString()}
                </strong>
            `;


            dashboardExpenseList.appendChild(expenseItem);

        });

    }

}


// Expense icons
function getExpenseIcon(category) {

    if (category === "Food") {
        return "🍴";
    }

    if (category === "Transport") {
        return "🚗";
    }

    if (category === "Data") {
        return "📱";
    }

    if (category === "Shopping") {
        return "🛍️";
    }

    return "💳";

}


// Run dashboard update
updateDashboard();


// ==============================
// REPORTS
// ==============================

function updateReports() {

    const savedExpenses =
        JSON.parse(localStorage.getItem("expenses")) || [];


    // Category totals
    let food = 0;
    let transport = 0;
    let data = 0;
    let shopping = 0;
    let other = 0;


    savedExpenses.forEach(function(expense) {

        const amount =
            Number(expense.amount);

        if (expense.category === "Food") {

            food += amount;

        } else if (expense.category === "Transport") {

            transport += amount;

        } else if (expense.category === "Data") {

            data += amount;

        } else if (expense.category === "Shopping") {

            shopping += amount;

        } else {

            other += amount;

        }

    });


    // Get highest category amount
    const highest =
        Math.max(
            food,
            transport,
            data,
            shopping,
            other,
            1
        );


    // Chart bars
    const foodBar =
        document.getElementById("reportFoodBar");

    const transportBar =
        document.getElementById("reportTransportBar");

    const dataBar =
        document.getElementById("reportDataBar");

    const shoppingBar =
        document.getElementById("reportShoppingBar");

    const otherBar =
        document.getElementById("reportOtherBar");


    if (foodBar) {

        foodBar.style.height =
            (food / highest * 100) + "%";

    }

    if (transportBar) {

        transportBar.style.height =
            (transport / highest * 100) + "%";

    }

    if (dataBar) {

        dataBar.style.height =
            (data / highest * 100) + "%";

    }

    if (shoppingBar) {

        shoppingBar.style.height =
            (shopping / highest * 100) + "%";

    }

    if (otherBar) {

        otherBar.style.height =
            (other / highest * 100) + "%";

    }


    // Total spending
    const total =
        food +
        transport +
        data +
        shopping +
        other;


    // Category percentages
    updateCategory(
        "foodCategoryFill",
        "foodPercentage",
        food,
        total
    );

    updateCategory(
        "transportCategoryFill",
        "transportPercentage",
        transport,
        total
    );

    updateCategory(
        "dataCategoryFill",
        "dataPercentage",
        data,
        total
    );

}


// Update category progress
function updateCategory(
    fillId,
    percentageId,
    amount,
    total
) {

    const fill =
        document.getElementById(fillId);

    const percentage =
        document.getElementById(percentageId);


    let percent = 0;


    if (total > 0) {

        percent =
            (amount / total) * 100;

    }


    if (fill) {

        fill.style.width =
            percent + "%";

    }


    if (percentage) {

        percentage.textContent =
            Math.round(percent) + "%";

    }

}


// Run reports update
updateReports();