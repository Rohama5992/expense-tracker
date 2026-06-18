// =======================================
// Expense Tracker Pro
// app.js
// Main Frontend Initializer
// =======================================

// ------------------------------
// Run When Page Loads
// ------------------------------

document.addEventListener("DOMContentLoaded", () => {

    console.log("App Initialized");

    // Initialize Core Features
    initializeTheme();
    checkAuthStatus();
    loadUserData();
    initializeUI();
    bindGlobalEvents();

});

// ------------------------------
// CHECK AUTHENTICATION
// ------------------------------

function checkAuthStatus() {

    const token =
        localStorage.getItem("token");

    const currentPage =
        window.location.pathname;

    // If NOT logged in → block dashboard
    if (!token && currentPage.includes("dashboard")) {

        window.location.href = "login.html";

    }

    // If logged in → block login/register pages
    if (token &&
        (currentPage.includes("login") ||
         currentPage.includes("register"))
    ) {

        window.location.href = "dashboard.html";

    }

}

// ------------------------------
// LOAD USER DATA
// ------------------------------

function loadUserData() {

    const user =
        JSON.parse(localStorage.getItem("user"));

    if (!user) return;

    const nameEl =
        document.getElementById("userName");

    const emailEl =
        document.getElementById("userEmail");

    if (nameEl) {

        nameEl.textContent =
            user.fullName || user.username;

    }

    if (emailEl) {

        emailEl.textContent =
            user.email;

    }

}

// ------------------------------
// THEME INITIALIZATION
// ------------------------------

function initializeTheme() {

    const theme =
        localStorage.getItem("theme");

    if (theme === "dark") {

        document.body.classList.add("dark-mode");

    }

}

// Toggle Theme (global function)
function toggleTheme() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        localStorage.setItem("theme", "dark");

    } else {

        localStorage.setItem("theme", "light");

    }

}

// ------------------------------
// GLOBAL UI INIT
// ------------------------------

function initializeUI() {

    initializeSidebar();
    initializeNotifications();
    initializeScrollButton();

}

// ------------------------------
// SIDEBAR TOGGLE (MOBILE)
// ------------------------------

function initializeSidebar() {

    const sidebarBtn =
        document.getElementById("sidebarToggle");

    const sidebar =
        document.querySelector(".sidebar");

    if (!sidebarBtn || !sidebar) return;

    sidebarBtn.addEventListener("click", () => {

        sidebar.classList.toggle("active");

    });

}

// ------------------------------
// NOTIFICATION SYSTEM
// ------------------------------

function initializeNotifications() {

    window.showNotification = function (message, type = "success") {

        const box =
            document.createElement("div");

        box.className =
            `notification ${type}`;

        box.innerText =
            message;

        document.body.appendChild(box);

        setTimeout(() => {

            box.classList.add("show");

        }, 100);

        setTimeout(() => {

            box.remove();

        }, 3000);

    };

}

// ------------------------------
// SCROLL TO TOP BUTTON
// ------------------------------

function initializeScrollButton() {

    const btn =
        document.getElementById("scrollTopBtn");

    if (!btn) return;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {

            btn.style.display = "block";

        } else {

            btn.style.display = "none";

        }

    });

    btn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

// ------------------------------
// LOGOUT FUNCTION
// ------------------------------

function logout() {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "login.html";

}

// ------------------------------
// FORMAT HELPERS
// ------------------------------

function formatCurrency(amount) {

    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
    }).format(amount);

}

function formatDate(date) {

    return new Date(date).toLocaleDateString();

}

// ------------------------------
// API HELPER (for future backend use)
// ------------------------------

async function apiRequest(url, method = "GET", data = null) {

    const token =
        localStorage.getItem("token");

    const options = {

        method,

        headers: {
            "Content-Type": "application/json",
            "Authorization": token ? `Bearer ${token}` : ""
        }

    };

    if (data) {

        options.body =
            JSON.stringify(data);

    }

    const response =
        await fetch(url, options);

    return await response.json();

}

// ------------------------------
// INITIAL APP STATE
// ------------------------------

function initializeAppState() {

    console.log("App Ready");

}

// Call it
initializeAppState();