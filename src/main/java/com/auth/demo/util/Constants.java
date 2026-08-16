package com.auth.demo.util;

public final class Constants {

    private Constants() {
        // Prevent object creation
    }

    // JWT
    public static final String AUTHORIZATION_HEADER = "Authorization";
    public static final String BEARER_PREFIX = "Bearer ";

    // Roles
    public static final String ROLE_USER = "USER";
    public static final String ROLE_ADMIN = "ADMIN";

    // API Messages
    public static final String LOGIN_SUCCESS = "Login Successful";
    public static final String LOGOUT_SUCCESS = "Logged out successfully";
    public static final String REGISTRATION_SUCCESS =
            "User registered successfully";

    // Error Messages
    public static final String INVALID_CREDENTIALS =
            "Invalid email or password";

    public static final String USER_ALREADY_EXISTS =
            "An account with this email already exists";

    public static final String USER_NOT_FOUND =
            "User not found";
}