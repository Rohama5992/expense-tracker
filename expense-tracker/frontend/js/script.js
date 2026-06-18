// =======================================
// Expense Tracker Pro
// script.js
// Common Frontend Functions
// =======================================

// ----------------------------
// Page Loaded
// ----------------------------

document.addEventListener(
    "DOMContentLoaded",
    () => {

        initializeTheme();

        initializeTooltips();

        initializeLoader();

        initializeScrollTop();

        console.log(
            "Expense Tracker Loaded"
        );

    }
);

// ----------------------------
// Dark / Light Mode
// ----------------------------

function initializeTheme() {

    const savedTheme =
        localStorage.getItem(
            "theme"
        );

    if (
        savedTheme === "dark"
    ) {

        document.body.classList.add(
            "dark-mode"
        );

    }

}

function toggleTheme() {

    document.body.classList.toggle(
        "dark-mode"
    );

    if (
        document.body.classList.contains(
            "dark-mode"
        )
    ) {

        localStorage.setItem(
            "theme",
            "dark"
        );

    } else {

        localStorage.setItem(
            "theme",
            "light"
        );

    }

}

// ----------------------------
// Notification System
// ----------------------------

function showToast(
    message,
    type = "success"
) {

    const toast =
        document.createElement(
            "div"
        );

    toast.className =
        `toast ${type}`;

    toast.innerText =
        message;

    document.body.appendChild(
        toast
    );

    setTimeout(() => {

        toast.classList.add(
            "show"
        );

    }, 100);

    setTimeout(() => {

        toast.remove();

    }, 3000);

}

// ----------------------------
// Loader
// ----------------------------

function initializeLoader() {

    const loader =
        document.getElementById(
            "loader"
        );

    if (loader) {

        setTimeout(() => {

            loader.style.display =
                "none";

        }, 1000);

    }

}

// ----------------------------
// Scroll To Top
// ----------------------------

function initializeScrollTop() {

    const button =
        document.getElementById(
            "scrollTopBtn"
        );

    if (!button) return;

    window.addEventListener(
        "scroll",
        () => {

            if (
                window.scrollY > 300
            ) {

                button.style.display =
                    "block";

            } else {

                button.style.display =
                    "none";

            }

        }
    );

    button.addEventListener(
        "click",
        () => {

            window.scrollTo({

                top: 0,

                behavior:
                    "smooth"

            });

        }
    );

}

// ----------------------------
// Mobile Sidebar
// ----------------------------

function openSidebar() {

    const sidebar =
        document.querySelector(
            ".sidebar"
        );

    if (sidebar) {

        sidebar.classList.add(
            "active"
        );

    }

}

function closeSidebar() {

    const sidebar =
        document.querySelector(
            ".sidebar"
        );

    if (sidebar) {

        sidebar.classList.remove(
            "active"
        );

    }

}

// ----------------------------
// Modal Functions
// ----------------------------

function openModal(id) {

    const modal =
        document.getElementById(
            id
        );

    if (modal) {

        modal.style.display =
            "flex";

    }

}

function closeModal(id) {

    const modal =
        document.getElementById(
            id
        );

    if (modal) {

        modal.style.display =
            "none";

    }

}

// ----------------------------
// Form Validation
// ----------------------------

function validateEmail(
    email
) {

    const regex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(
        email
    );

}

function validatePassword(
    password
) {

    return password.length >= 6;

}

// ----------------------------
// Password Toggle
// ----------------------------

function togglePassword(
    inputId
) {

    const input =
        document.getElementById(
            inputId
        );

    if (!input) return;

    if (
        input.type ===
        "password"
    ) {

        input.type =
            "text";

    } else {

        input.type =
            "password";

    }

}

// ----------------------------
// Utility Functions
// ----------------------------

function formatCurrency(
    amount
) {

    return new Intl.NumberFormat(
        "en-US",
        {

            style:
                "currency",

            currency:
                "USD"

        }

    ).format(amount);

}

function formatDate(
    date
) {

    return new Date(
        date
    ).toLocaleDateString();

}

// ----------------------------
// Local Storage Helpers
// ----------------------------

function saveData(
    key,
    data
) {

    localStorage.setItem(

        key,

        JSON.stringify(data)

    );

}

function getData(
    key
) {

    return JSON.parse(

        localStorage.getItem(
            key
        )

    );

}

function removeData(
    key
) {

    localStorage.removeItem(
        key
    );

}

// ----------------------------
// Logout
// ----------------------------

function logout() {

    localStorage.removeItem(
        "token"
    );

    localStorage.removeItem(
        "user"
    );

    showToast(
        "Logged Out Successfully",
        "success"
    );

    setTimeout(() => {

        window.location.href =
            "login.html";

    }, 1000);

}

// ----------------------------
// Search Helper
// ----------------------------

function searchItems(
    keyword,
    items
) {

    return items.filter(
        item =>

            JSON.stringify(
                item
            )

            .toLowerCase()

            .includes(

                keyword
                .toLowerCase()

            )
    );

}

// ----------------------------
// Pagination Helper
// ----------------------------

function paginate(
    data,
    page,
    perPage
) {

    const start =

        (page - 1)

        * perPage;

    return data.slice(

        start,

        start + perPage

    );

}

// ----------------------------
// Tooltips
// ----------------------------

function initializeTooltips() {

    const elements =
        document.querySelectorAll(
            "[data-tooltip]"
        );

    elements.forEach(
        element => {

            element.addEventListener(
                "mouseenter",
                () => {

                    console.log(
                        element.dataset.tooltip
                    );

                }
            );

        }
    );

}

// ----------------------------
// Success Message
// ----------------------------

function showSuccess(
    message
) {

    showToast(
        message,
        "success"
    );

}

// ----------------------------
// Error Message
// ----------------------------

function showError(
    message
) {

    showToast(
        message,
        "error"
    );

}