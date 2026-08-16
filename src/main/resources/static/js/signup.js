document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("signupForm");

    const fullNameInput = document.getElementById("fullName");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const confirmPasswordInput =
        document.getElementById("confirmPassword");

    const termsCheckbox = document.getElementById("terms");

    const message = document.getElementById("signupMessage");
    const signupButton = document.getElementById("signupButton");

    const togglePassword =
        document.getElementById("togglePassword");

    const toggleConfirmPassword =
        document.getElementById("toggleConfirmPassword");

    const strengthBar =
        document.getElementById("strengthBar");

    const strengthText =
        document.getElementById("strengthText");


    /* =====================================================
       SHOW MESSAGE
       ===================================================== */

    function showMessage(text, type) {

        message.textContent = text;
        message.className = "form-message " + type;
        message.hidden = false;
    }


    function clearMessage() {

        message.textContent = "";
        message.className = "form-message";
        message.hidden = true;
    }


    /* =====================================================
       FIELD ERROR
       ===================================================== */

    function showFieldError(id, text) {

        const element = document.getElementById(id);

        if (element) {
            element.textContent = text;
        }
    }


    function clearFieldErrors() {

        document.querySelectorAll(".field-error")
            .forEach(function (element) {
                element.textContent = "";
            });
    }


    /* =====================================================
       PASSWORD SHOW / HIDE
       ===================================================== */

    function setupPasswordToggle(button, input) {

        if (!button || !input) return;

        button.addEventListener("click", function () {

            if (input.type === "password") {

                input.type = "text";

                button.textContent = "🙈";
                button.setAttribute(
                    "aria-label",
                    "Hide password"
                );
                button.setAttribute(
                    "aria-pressed",
                    "true"
                );

            } else {

                input.type = "password";

                button.textContent = "👁";
                button.setAttribute(
                    "aria-label",
                    "Show password"
                );
                button.setAttribute(
                    "aria-pressed",
                    "false"
                );
            }
        });
    }


    setupPasswordToggle(
        togglePassword,
        passwordInput
    );

    setupPasswordToggle(
        toggleConfirmPassword,
        confirmPasswordInput
    );


    /* =====================================================
       PASSWORD STRENGTH
       ===================================================== */

    passwordInput.addEventListener("input", function () {

        const password = passwordInput.value;

        let strength = 0;

        if (password.length >= 8) {
            strength++;
        }

        if (/[A-Z]/.test(password)) {
            strength++;
        }

        if (/[a-z]/.test(password)) {
            strength++;
        }

        if (/[0-9]/.test(password)) {
            strength++;
        }

        if (/[^A-Za-z0-9]/.test(password)) {
            strength++;
        }


        if (password.length === 0) {

            strengthBar.style.width = "0%";
            strengthText.textContent =
                "Use at least 8 characters";

        } else if (strength <= 2) {

            strengthBar.style.width = "30%";
            strengthText.textContent =
                "Weak password";

        } else if (strength === 3) {

            strengthBar.style.width = "60%";
            strengthText.textContent =
                "Medium password";

        } else {

            strengthBar.style.width = "100%";
            strengthText.textContent =
                "Strong password";
        }

    });


    /* =====================================================
       FORM SUBMIT
       ===================================================== */

    form.addEventListener("submit", async function (event) {

        event.preventDefault();

        clearMessage();
        clearFieldErrors();


        /* ==============================
           GET VALUES
           ============================== */

        const fullName =
            fullNameInput.value.trim();

        const email =
            emailInput.value.trim();

        const password =
            passwordInput.value;

        const confirmPassword =
            confirmPasswordInput.value;


        /* ==============================
           FRONTEND VALIDATION
           ============================== */

        if (fullName.length === 0) {

            showFieldError(
                "fullNameError",
                "Full name is required."
            );

            fullNameInput.focus();
            return;
        }


        if (email.length === 0) {

            showFieldError(
                "emailError",
                "Email is required."
            );

            emailInput.focus();
            return;
        }


        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            showFieldError(
                "emailError",
                "Please enter a valid email address."
            );

            emailInput.focus();
            return;
        }


        if (password.length === 0) {

            showFieldError(
                "passwordError",
                "Password is required."
            );

            passwordInput.focus();
            return;
        }


        /*
         * Your HTML currently requires 8 characters.
         * The backend requires minimum 6.
         * We keep 8 here because your signup page
         * says "Use at least 8 characters".
         */

        if (password.length < 8) {

            showFieldError(
                "passwordError",
                "Password must contain at least 8 characters."
            );

            passwordInput.focus();
            return;
        }


        if (confirmPassword.length === 0) {

            showFieldError(
                "confirmPasswordError",
                "Please confirm your password."
            );

            confirmPasswordInput.focus();
            return;
        }


        if (password !== confirmPassword) {

            showFieldError(
                "confirmPasswordError",
                "Passwords do not match."
            );

            confirmPasswordInput.focus();
            return;
        }


        if (!termsCheckbox.checked) {

            showMessage(
                "Please agree to the Terms of Service and Privacy Policy.",
                "error"
            );

            return;
        }


        /* =================================================
           DISABLE BUTTON
           ================================================= */

        signupButton.disabled = true;

        const buttonText =
            signupButton.querySelector(".button-text");

        if (buttonText) {
            buttonText.textContent =
                "Creating Account...";
        }


        /* =================================================
           SEND DATA TO SPRING BOOT
           ================================================= */

        try {

            const response = await fetch(
                "/api/auth/signup",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({

                        /*
                         * IMPORTANT:
                         *
                         * HTML uses fullName.
                         * Backend expects name.
                         *
                         * Therefore we send:
                         *
                         * name: fullName
                         */

                        name: fullName,

                        email: email,

                        password: password
                    })
                }
            );


            /* =================================================
               READ RESPONSE
               ================================================= */

            let data = {};

            try {
                data = await response.json();
            } catch (error) {
                console.log(
                    "Response does not contain JSON."
                );
            }


            /* =================================================
               ERROR RESPONSE
               ================================================= */

            if (!response.ok) {

                let errorMessage =
                    "Account creation failed.";

                if (data.message) {

                    errorMessage = data.message;

                } else if (data.error) {

                    errorMessage = data.error;

                }


                showMessage(
                    errorMessage,
                    "error"
                );

                return;
            }


            /* =================================================
               SUCCESS
               ================================================= */

            if (data.token) {

                localStorage.setItem(
                    "authToken",
                    data.token
                );
            }


            if (data.id ||
                data.name ||
                data.email ||
                data.role) {

                const user = {

                    id: data.id,

                    name: data.name || fullName,

                    email: data.email || email,

                    role: data.role || "USER"
                };

                localStorage.setItem(
                    "user",
                    JSON.stringify(user)
                );
            }


            showMessage(
                "Account created successfully!",
                "success"
            );


            /* Clear form */

            form.reset();


            /* Redirect to login */

            setTimeout(function () {

                window.location.href =
                    "/login.html";

            }, 1500);


        } catch (error) {

            console.error(
                "Signup error:",
                error
            );

            showMessage(
                "Unable to connect to the server. Please make sure Spring Boot is running.",
                "error"
            );

        } finally {

            signupButton.disabled = false;

            if (buttonText) {

                buttonText.textContent =
                    "Create Account";
            }
        }

    });

});