document.addEventListener("DOMContentLoaded", function () {

    // ============================================================
    // SECUREAUTH PROFILE
    // ============================================================

    // ------------------------------------------------------------
    // GET ELEMENTS
    // ------------------------------------------------------------

    const sidebar =
        document.getElementById("sidebar");

    const menuButton =
        document.getElementById("menuButton");

    const profileName =
        document.getElementById("profileName");

    const profileEmail =
        document.getElementById("profileEmail");

    const profileRole =
        document.getElementById("profileRole");

    const userName =
        document.getElementById("userName");

    const userEmail =
        document.getElementById("userEmail");

    const userRole =
        document.getElementById("userRole");

    const logoutButton =
        document.getElementById("logoutButton");

    const profileLogoutButton =
        document.getElementById("profileLogoutButton");


    // ------------------------------------------------------------
    // GET TOKEN
    // ------------------------------------------------------------

    const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");


    // ------------------------------------------------------------
    // CHECK LOGIN
    // ------------------------------------------------------------

    if (!token) {

        window.location.replace("/login.html");

        return;
    }


    // ------------------------------------------------------------
    // GET SAVED USER
    // ------------------------------------------------------------

    let user = null;

    try {

        const localUser =
            localStorage.getItem("user");

        const sessionUser =
            sessionStorage.getItem("user");

        if (localUser) {

            user = JSON.parse(localUser);

        } else if (sessionUser) {

            user = JSON.parse(sessionUser);
        }

    } catch (error) {

        console.error(
            "Unable to read saved user information:",
            error
        );

        user = null;
    }


    // ------------------------------------------------------------
    // DEFAULT USER INFORMATION
    // ------------------------------------------------------------

    let name = "User";

    let email = "user@example.com";

    let role = "USER";


    if (user) {

        name =
            user.name ||
            user.fullName ||
            user.username ||
            "User";

        email =
            user.email ||
            "user@example.com";

        role =
            user.role ||
            "USER";
    }


    // ------------------------------------------------------------
    // DISPLAY USER INFORMATION
    // ------------------------------------------------------------

    if (profileName) {

        profileName.textContent = name;
    }


    if (profileEmail) {

        profileEmail.textContent = email;
    }


    if (profileRole) {

        profileRole.textContent =
            String(role).toUpperCase();
    }


    if (userName) {

        userName.textContent = name;
    }


    if (userEmail) {

        userEmail.textContent = email;
    }


    if (userRole) {

        userRole.textContent =
            String(role).toUpperCase();
    }


    // ------------------------------------------------------------
    // MOBILE MENU
    // ------------------------------------------------------------

    if (menuButton && sidebar) {

        menuButton.addEventListener(
            "click",
            function () {

                sidebar.classList.toggle(
                    "sidebar-open"
                );

            }
        );
    }


    // ------------------------------------------------------------
    // CLOSE SIDEBAR WHEN NAVIGATION LINK IS CLICKED
    // ------------------------------------------------------------

    const navItems =
        document.querySelectorAll(
            ".nav-item"
        );


    navItems.forEach(function (item) {

        item.addEventListener(
            "click",
            function () {

                if (sidebar) {

                    sidebar.classList.remove(
                        "sidebar-open"
                    );
                }

            }
        );

    });


    // ------------------------------------------------------------
    // LOGOUT FUNCTION
    // ------------------------------------------------------------

    function logout() {

        const confirmed =
            window.confirm(
                "Are you sure you want to sign out?"
            );


        if (!confirmed) {

            return;
        }


        // Remove authentication information
        localStorage.removeItem("token");

        localStorage.removeItem("user");

        sessionStorage.removeItem("token");

        sessionStorage.removeItem("user");


        // Remove remembered email if you
        // don't want it stored after logout.
        // Keep it if your login page should
        // remember the email address.
        //
        // localStorage.removeItem("rememberedEmail");


        // Go back to login
        window.location.replace(
            "/login.html"
        );
    }


    // ------------------------------------------------------------
    // SIDEBAR LOGOUT
    // ------------------------------------------------------------

    if (logoutButton) {

        logoutButton.addEventListener(
            "click",
            logout
        );
    }


    // ------------------------------------------------------------
    // PROFILE PAGE LOGOUT
    // ------------------------------------------------------------

    if (profileLogoutButton) {

        profileLogoutButton.addEventListener(
            "click",
            logout
        );
    }


    // ------------------------------------------------------------
    // PREVENT DASHBOARD/PROFILE ACCESS AFTER LOGOUT
    // ------------------------------------------------------------

    window.addEventListener(
        "pageshow",
        function () {

            const currentToken =
                localStorage.getItem("token") ||
                sessionStorage.getItem("token");


            if (!currentToken) {

                window.location.replace(
                    "/login.html"
                );
            }

        }
    );


    // ------------------------------------------------------------
    // LOG
    // ------------------------------------------------------------

    console.log(
        "SecureAuth profile.js loaded successfully."
    );

});