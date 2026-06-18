document.addEventListener("DOMContentLoaded", () => {

    const registerForm =
        document.getElementById("registerForm");

    const messageBox =
        document.getElementById("messageBox");

    if (registerForm) {

        registerForm.addEventListener(
            "submit",
            function (e) {

                e.preventDefault();

                const fullName =
                    document.getElementById("fullName").value;

                const username =
                    document.getElementById("username").value;

                const email =
                    document.getElementById("email").value;

                const phone =
                    document.getElementById("phone").value;

                const password =
                    document.getElementById("password").value;

                const confirmPassword =
                    document.getElementById("confirmPassword").value;

                const currency =
                    document.getElementById("currency").value;

                if (password !== confirmPassword) {

                    messageBox.innerHTML =
                        "Passwords do not match.";

                    messageBox.className =
                        "error-message";

                    return;
                }

                const userData = {

                    fullName,
                    username,
                    email,
                    phone,
                    password,
                    currency

                };

                localStorage.setItem(
                    "expenseTrackerUser",
                    JSON.stringify(userData)
                );

                messageBox.innerHTML =
                    "Account created successfully. Redirecting to login page...";

                messageBox.className =
                    "success-message";

                setTimeout(() => {

                    window.location.href =
                        "login.html";

                }, 2000);

            }
        );
    }
});