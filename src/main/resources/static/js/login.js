document.addEventListener("DOMContentLoaded", function () {

    console.log("SecureAuth login.js loaded successfully.");

    const loginForm = document.getElementById("loginForm");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const loginButton = document.getElementById("loginButton");
    const loginMessage = document.getElementById("loginMessage");
    const togglePassword = document.getElementById("togglePassword");

    // =====================================================
    // SHOW / HIDE PASSWORD
    // =====================================================

    if (togglePassword) {

        togglePassword.addEventListener("click", function () {

            if (passwordInput.type === "password") {

                passwordInput.type = "text";

                togglePassword.textContent = "🙈";
                togglePassword.setAttribute(
                    "aria-label",
                    "Hide password"
                );

            } else {

                passwordInput.type = "password";

                togglePassword.textContent = "👁";
                togglePassword.setAttribute(
                    "aria-label",
                    "Show password"
                );
            }
        });
    }


    // =====================================================
    // DISPLAY MESSAGE
    // =====================================================

    function showMessage(message, type) {

        if (!loginMessage) {
            alert(message);
            return;
        }

        loginMessage.hidden = false;
        loginMessage.textContent = message;

        loginMessage.className =
            "form-message " + type;
    }


    // =====================================================
    // LOGIN FORM
    // =====================================================

    if (loginForm) {

        loginForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            console.log("Login form submitted.");

            const email = emailInput.value.trim();
            const password = passwordInput.value;

            // ---------------------------------------------
            // BASIC VALIDATION
            // ---------------------------------------------

            if (!email) {

                showMessage(
                    "Please enter your email address.",
                    "error"
                );

                emailInput.focus();
                return;
            }

            if (!password) {

                showMessage(
                    "Please enter your password.",
                    "error"
                );

                passwordInput.focus();
                return;
            }


            // ---------------------------------------------
            // DISABLE BUTTON
            // ---------------------------------------------

            loginButton.disabled = true;

            const buttonText =
                loginButton.querySelector(".button-text");

            if (buttonText) {
                buttonText.textContent = "Signing in...";
            }


            try {

                console.log("Sending login request...");


                // =================================================
                // SEND LOGIN REQUEST TO SPRING BOOT
                // =================================================

                const response = await fetch(
                    "/api/auth/login",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify({
                            email: email,
                            password: password
                        })
                    }
                );


                console.log(
                    "Login HTTP status:",
                    response.status
                );


                // =================================================
                // READ SERVER RESPONSE
                // =================================================

                const data = await response.json();

                console.log(
                    "Login server response:",
                    data
                );


                // =================================================
                // LOGIN FAILED
                // =================================================

                if (!response.ok) {

                    showMessage(
                        data.message ||
                        data.error ||
                        "Invalid email or password.",
                        "error"
                    );

                    loginButton.disabled = false;

                    if (buttonText) {
                        buttonText.textContent = "Sign In";
                    }

                    return;
                }


                // =================================================
                // LOGIN SUCCESSFUL
                // =================================================

                console.log("Login successful.");
                console.log("Authentication response:", data);


                // -------------------------------------------------
                // GET JWT TOKEN
                // -------------------------------------------------

                const token =
                    data.token ||
                    data.accessToken ||
                    data.jwt;


                if (!token) {

                    console.error(
                        "Login succeeded but JWT token was not found.",
                        data
                    );

                    showMessage(
                        "Login successful, but authentication token was not received.",
                        "error"
                    );

                    loginButton.disabled = false;

                    if (buttonText) {
                        buttonText.textContent = "Sign In";
                    }

                    return;
                }


                // =================================================
                // SAVE JWT TOKEN
                // =================================================

                localStorage.setItem(
                    "authToken",
                    token
                );


                // =================================================
                // SAVE USER INFORMATION
                // =================================================

                if (data.id !== undefined) {

                    localStorage.setItem(
                        "userId",
                        data.id
                    );
                }

                if (data.name) {

                    localStorage.setItem(
                        "userName",
                        data.name
                    );
                }

                if (data.email) {

                    localStorage.setItem(
                        "userEmail",
                        data.email
                    );
                }

                if (data.role) {

                    localStorage.setItem(
                        "userRole",
                        data.role
                    );
                }


                // =================================================
                // SUCCESS MESSAGE
                // =================================================

                showMessage(
                    "Login successful! Redirecting to dashboard...",
                    "success"
                );


                console.log(
                    "JWT token saved successfully."
                );

                console.log(
                    "Redirecting to dashboard..."
                );


                // =================================================
                // REDIRECT TO DASHBOARD
                // =================================================

                setTimeout(function () {

                    window.location.href =
                        "/dashboard.html";

                }, 700);

            }


            // =====================================================
            // NETWORK / SERVER ERROR
            // =====================================================

            catch (error) {

                console.error(
                    "Login request failed:",
                    error
                );

                showMessage(
                    "Unable to connect to the server. Please try again.",
                    "error"
                );

                loginButton.disabled = false;

                if (buttonText) {
                    buttonText.textContent = "Sign In";
                }
            }

        });
    }

});