// =======================================
// Expense Tracker Pro
// charts.js
// =======================================

// ------------------------------
// Chart Instances
// ------------------------------

let pieChart;
let barChart;
let lineChart;

// ------------------------------
// Initialize Charts
// ------------------------------

document.addEventListener("DOMContentLoaded", () => {

    loadAllCharts();

});

// ------------------------------
// Load All Charts
// ------------------------------

function loadAllCharts() {

    loadPieChart();

    loadBarChart();

    loadLineChart();

}

// ------------------------------
// Get Data (from localStorage or API)
// ------------------------------

function getTransactions() {

    return JSON.parse(
        localStorage.getItem("transactions")
    ) || [];

}

// ------------------------------
// PIE CHART - Expense Categories
// ------------------------------

function loadPieChart() {

    const ctx =
        document.getElementById("pieChart");

    if (!ctx) return;

    const transactions =
        getTransactions();

    let categories = {};

    transactions.forEach(t => {

        if (t.type === "expense") {

            categories[t.category] =
                (categories[t.category] || 0)
                + t.amount;

        }

    });

    const labels =
        Object.keys(categories);

    const data =
        Object.values(categories);

    if (pieChart) pieChart.destroy();

    pieChart = new Chart(ctx, {

        type: "pie",

        data: {

            labels: labels,

            datasets: [{

                label: "Expenses by Category",

                data: data,

                backgroundColor: [

                    "#ef4444",
                    "#f59e0b",
                    "#3b82f6",
                    "#10b981",
                    "#8b5cf6",
                    "#ec4899"

                ]

            }]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    position: "bottom"

                }

            }

        }

    });

}

// ------------------------------
// BAR CHART - Monthly Expenses
// ------------------------------

function loadBarChart() {

    const ctx =
        document.getElementById("barChart");

    if (!ctx) return;

    const transactions =
        getTransactions();

    let monthly = {};

    transactions.forEach(t => {

        const date =
            new Date(t.date);

        const month =
            date.toLocaleString("default", {
                month: "short"
            });

        if (t.type === "expense") {

            monthly[month] =
                (monthly[month] || 0)
                + t.amount;

        }

    });

    const labels =
        Object.keys(monthly);

    const data =
        Object.values(monthly);

    if (barChart) barChart.destroy();

    barChart = new Chart(ctx, {

        type: "bar",

        data: {

            labels: labels,

            datasets: [{

                label: "Monthly Expenses",

                data: data,

                backgroundColor: "#2563eb"

            }]

        },

        options: {

            responsive: true,

            scales: {

                y: {

                    beginAtZero: true

                }

            }

        }

    });

}

// ------------------------------
// LINE CHART - Income vs Expense
// ------------------------------

function loadLineChart() {

    const ctx =
        document.getElementById("lineChart");

    if (!ctx) return;

    const transactions =
        getTransactions();

    let incomeData = {};
    let expenseData = {};

    transactions.forEach(t => {

        const date =
            new Date(t.date);

        const month =
            date.toLocaleString("default", {
                month: "short"
            });

        if (t.type === "income") {

            incomeData[month] =
                (incomeData[month] || 0)
                + t.amount;

        } else {

            expenseData[month] =
                (expenseData[month] || 0)
                + t.amount;

        }

    });

    const labels =
        [...new Set([
            ...Object.keys(incomeData),
            ...Object.keys(expenseData)
        ])];

    const incomeValues =
        labels.map(l => incomeData[l] || 0);

    const expenseValues =
        labels.map(l => expenseData[l] || 0);

    if (lineChart) lineChart.destroy();

    lineChart = new Chart(ctx, {

        type: "line",

        data: {

            labels: labels,

            datasets: [

                {

                    label: "Income",

                    data: incomeValues,

                    borderColor: "#10b981",

                    backgroundColor: "transparent",

                    tension: 0.4

                },

                {

                    label: "Expenses",

                    data: expenseValues,

                    borderColor: "#ef4444",

                    backgroundColor: "transparent",

                    tension: 0.4

                }

            ]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    position: "bottom"

                }

            },

            scales: {

                y: {

                    beginAtZero: true

                }

            }

        }

    });

}

// ------------------------------
// Refresh Charts
// ------------------------------

function refreshCharts() {

    loadAllCharts();

}