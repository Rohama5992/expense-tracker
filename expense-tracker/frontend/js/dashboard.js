// ================= STORAGE =================
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
let budget = Number(localStorage.getItem("budget")) || 0;
let goals = JSON.parse(localStorage.getItem("goals")) || [];

// ================= INIT =================
window.onload = function () {
    renderTransactions();
    updateSummary();
    renderBudget();
    renderGoals();
    loadCharts();
};

// ================= TRANSACTION FORM =================
const transactionForm = document.getElementById("transactionForm");

if (transactionForm) {
    transactionForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const title = document.getElementById("title").value;
        const amount = Number(document.getElementById("amount").value);
        const type = document.getElementById("type").value;
        const category = document.getElementById("transactionCategory").value;
        const date = document.getElementById("transactionDate").value;

        transactions.push({
            id: Date.now(),
            title,
            amount,
            type,
            category,
            date
        });

        localStorage.setItem(
            "transactions",
            JSON.stringify(transactions)
        );

        this.reset();

        renderTransactions();
        updateSummary();
        loadCharts();
    });
}

// ================= TRANSACTION TABLE =================
function renderTransactions(data = transactions) {

    const tbody = document.querySelector(
        "#transaction-history tbody"
    );

    if (!tbody) return;

    tbody.innerHTML = "";

    if (data.length === 0) {
        tbody.innerHTML = `
        <tr>
            <td colspan="6">No transactions found</td>
        </tr>`;
        return;
    }

    data.forEach(t => {

        tbody.innerHTML += `
        <tr>
            <td>${t.title}</td>
            <td>$${t.amount}</td>
            <td>${t.category}</td>
            <td>${t.type}</td>
            <td>${t.date}</td>
            <td>
                <button onclick="editTransaction(${t.id})">
                    Edit
                </button>

                <button onclick="deleteTransaction(${t.id})">
                    Delete
                </button>

                <button onclick="viewTransaction(${t.id})">
                    View
                </button>
            </td>
        </tr>`;
    });
}

// ================= VIEW =================
function viewTransaction(id) {

    const t = transactions.find(x => x.id === id);

    if (!t) return;

    alert(
        `Title: ${t.title}
Amount: $${t.amount}
Category: ${t.category}
Type: ${t.type}
Date: ${t.date}`
    );
}

// ================= EDIT =================
function editTransaction(id) {

    const transaction =
        transactions.find(t => t.id === id);

    if (!transaction) return;

    document.getElementById("title").value =
        transaction.title;

    document.getElementById("amount").value =
        transaction.amount;

    document.getElementById("type").value =
        transaction.type;

    document.getElementById("transactionCategory").value =
        transaction.category;

    document.getElementById("transactionDate").value =
        transaction.date;

    deleteTransaction(id);
}

// ================= DELETE =================
function deleteTransaction(id) {

    transactions =
        transactions.filter(t => t.id !== id);

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

    renderTransactions();
    updateSummary();
    loadCharts();
}

// ================= SUMMARY =================
function updateSummary() {

    let income = 0;
    let expense = 0;

    transactions.forEach(t => {

        if (t.type === "income")
            income += t.amount;
        else
            expense += t.amount;
    });

    const balance = income - expense;

    document.getElementById("totalIncome").innerText =
        "$" + income;

    document.getElementById("totalExpense").innerText =
        "$" + expense;

    document.getElementById("balance").innerText =
        "$" + balance;

    const monthly = document.getElementById(
        "monthlySummary"
    );

    if (monthly) {
        monthly.innerText = "$" + balance;
    }
}

// ================= BUDGET =================
function createBudget() {

    budget =
        Number(
            document.getElementById(
                "budgetAmount"
            ).value
        );

    localStorage.setItem("budget", budget);

    renderBudget();
}

function updateBudget() {
    createBudget();
}

function renderBudget() {

    const status =
        document.querySelector(".budget-status");

    if (!status) return;

    status.innerText =
        "Budget: $" + budget;
}

// ================= GOALS =================
function createGoal() {

    const goal =
        prompt("Enter Financial Goal");

    if (!goal) return;

    goals.push(goal);

    localStorage.setItem(
        "goals",
        JSON.stringify(goals)
    );

    renderGoals();
}

function updateGoal() {
    createGoal();
}

function renderGoals() {

    const goalList =
        document.getElementById("goalList");

    if (!goalList) return;

    goalList.innerHTML = "";

    goals.forEach(goal => {

        goalList.innerHTML += `
        <div class="goal-item">
            ${goal}
        </div>`;
    });
}

// ================= FILTER =================
function applyFilter() {

    const search =
        document
            .getElementById("search")
            .value
            .toLowerCase();

    const category =
        document
            .getElementById("filterCategory")
            .value
            .toLowerCase();

    const filtered =
        transactions.filter(t => {

            const matchSearch =
                t.title.toLowerCase()
                    .includes(search)
                ||
                t.category.toLowerCase()
                    .includes(search);

            const matchCategory =
                category === "all"
                ||
                t.category.toLowerCase()
                    === category;

            return (
                matchSearch &&
                matchCategory
            );
        });

    renderTransactions(filtered);
}

// ================= CHARTS =================
let pie;
let bar;
let line;

function loadCharts() {

    const pieCanvas =
        document.getElementById(
            "incomeExpenseChart"
        );

    const barCanvas =
        document.getElementById(
            "categoryChart"
        );

    const lineCanvas =
        document.getElementById(
            "trendChart"
        );

    if (
        !pieCanvas ||
        !barCanvas ||
        !lineCanvas
    ) {
        return;
    }

    let income = 0;
    let expense = 0;

    const categories = {};
    const trends = {};

    transactions.forEach(t => {

        if (t.type === "income")
            income += t.amount;
        else
            expense += t.amount;

        categories[t.category] =
            (categories[t.category] || 0)
            + t.amount;

        trends[t.date] =
            (trends[t.date] || 0)
            + t.amount;
    });

    if (pie) pie.destroy();
    if (bar) bar.destroy();
    if (line) line.destroy();

    pie = new Chart(pieCanvas, {
        type: "pie",
        data: {
            labels: ["Income", "Expense"],
            datasets: [{
                data: [income, expense]
            }]
        }
    });

    bar = new Chart(barCanvas, {
        type: "bar",
        data: {
            labels: Object.keys(categories),
            datasets: [{
                label: "Categories",
                data: Object.values(categories)
            }]
        }
    });

    line = new Chart(lineCanvas, {
        type: "line",
        data: {
            labels: Object.keys(trends),
            datasets: [{
                label: "Trend",
                data: Object.values(trends)
            }]
        }
    });
}

// ================= LOGOUT =================
function logout() {

    localStorage.removeItem(
        "currentUser"
    );

    window.location.href =
        "login.html";
}