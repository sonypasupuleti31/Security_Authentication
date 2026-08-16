/* =========================================================
   SecureAuth - Logout
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const logoutButtons =
        document.querySelectorAll(
            "#logoutButton, .logout-button, [data-logout]"
        );

    logoutButtons.forEach(button => {

        button.addEventListener("click", async (event) => {

            event.preventDefault();

            try {

                const token =
                    localStorage.getItem("authToken");

                if (token) {

                    await fetch(
                        "/api/auth/logout",
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json",

                                "Authorization":
                                    "Bearer " + token
                            }
                        }
                    );
                }

            } catch (error) {

                console.error(
                    "Logout request failed:",
                    error
                );

            } finally {

                localStorage.removeItem("authToken");
                localStorage.removeItem("currentUser");

                window.location.href =
                    "/index.html";
            }
        });
    });
});