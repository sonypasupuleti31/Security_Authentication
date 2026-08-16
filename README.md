# 🔐 SecureAuth --- Secure Authentication Platform

SecureAuth is a full-stack authentication and user management
application built with **Java Spring Boot**, **Spring Security**,
**JWT**, **Spring Data JPA/Hibernate**, **MySQL**, **HTML**, **CSS**,
and **JavaScript**.

## 🚀 Overview

SecureAuth implements a complete authentication flow:

``` text
Signup → BCrypt Password Hashing → MySQL
Login → Spring Security → JWT Token → Protected Dashboard
Logout → Clear Authentication Data
```

The application separates the frontend, REST API, service layer,
repository layer, database entity layer, and security layer.

## ✨ Features

-   User registration and login
-   JWT-based authentication
-   BCrypt password hashing
-   Duplicate-email validation
-   Invalid-credential handling
-   Protected dashboard
-   User profile information
-   Logout functionality
-   Password show/hide
-   Frontend form validation
-   REST API communication with JavaScript `fetch()`
-   Spring Security authentication
-   MySQL persistence
-   Responsive professional UI

## 🛠️ Technology Stack

  Layer               Technology
  ------------------- -----------------------------
  Frontend            HTML5, CSS3, JavaScript
  Backend             Java, Spring Boot
  Security            Spring Security, JWT
  Password Security   BCrypt
  ORM                 Spring Data JPA / Hibernate
  Database            MySQL
  API                 REST
  Server              Embedded Tomcat
  Build Tool          Maven
  IDE                 Spring Tools for Eclipse

## 📁 Project Structure

``` text
SecureAuth/
├── src/main/java/com/auth/demo/
│   ├── config/
│   │   ├── SecurityConfig.java
│   │   └── PasswordEncoderConfig.java
│   ├── controller/
│   │   └── AuthController.java
│   ├── dto/
│   │   ├── AuthResponse.java
│   │   ├── LoginRequest.java
│   │   └── SignupRequest.java
│   ├── entity/
│   │   └── User.java
│   ├── repository/
│   │   └── UserRepository.java
│   ├── security/
│   │   ├── JwtAuthenticationFilter.java
│   │   └── JwtTokenProvider.java
│   └── service/
│       ├── AuthService.java
│       ├── CustomUserDetailsService.java
│       └── impl/
│           └── AuthServiceImpl.java
│
├── src/main/resources/
│   ├── static/
│   │   ├── css/
│   │   ├── js/
│   │   ├── images/
│   │   ├── index.html
│   │   ├── login.html
│   │   ├── signup.html
│   │   ├── dashboard.html
│   │   └── profile.html
│   └── application.properties
│
├── pom.xml
└── README.md
```

## 🗄️ Database

Create the MySQL database:

``` sql
CREATE DATABASE authdb;
```

The `users` table is mapped from the `User` JPA entity.

  Column       Description
  ------------ ------------------------
  `id`         Primary key
  `name`       User name
  `email`      Unique email
  `password`   BCrypt hashed password
  `role`       User role

Passwords are never intended to be stored as plain text.

## 🔐 Authentication Flow

### Signup

``` text
Signup Form
   ↓
POST /api/auth/signup
   ↓
SignupRequest validation
   ↓
Check whether email exists
   ↓
BCrypt password encoding
   ↓
Save User
   ↓
Generate JWT
   ↓
Return AuthResponse
```

### Login

``` text
Login Form
   ↓
POST /api/auth/login
   ↓
AuthenticationManager
   ↓
CustomUserDetailsService
   ↓
Find user by email
   ↓
BCrypt password verification
   ↓
Generate JWT
   ↓
Return token + user information
   ↓
Redirect to dashboard
```

### Protected Request

``` text
Browser
   ↓
Authorization: Bearer <JWT>
   ↓
JwtAuthenticationFilter
   ↓
Validate JWT
   ↓
Load UserDetails
   ↓
SecurityContext
   ↓
Protected resource
```

## 🌐 REST API

### Register

``` http
POST /api/auth/signup
Content-Type: application/json
```

``` json
{
  "name": "Sony",
  "email": "sony@example.com",
  "password": "Password@123"
}
```

### Login

``` http
POST /api/auth/login
Content-Type: application/json
```

``` json
{
  "email": "sony@example.com",
  "password": "Password@123"
}
```

### Logout

``` http
POST /api/auth/logout
```

## ⚙️ Configuration

Example `application.properties`:

``` properties
spring.datasource.url=jdbc:mysql://localhost:3306/authdb
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

jwt.secret=YOUR_LONG_SECRET_KEY_AT_LEAST_32_CHARACTERS
jwt.expiration=86400000

server.port=8085
```

**Do not commit real database passwords or JWT secrets to GitHub.**

## ▶️ How to Run

1.  Start MySQL.
2.  Create the `authdb` database.
3.  Configure `application.properties`.
4.  Open the project in Eclipse, Spring Tools for Eclipse, or IntelliJ
    IDEA.
5.  Run the Spring Boot main application.
6.  Open:

``` text
http://localhost:8085/index.html
```

## 🧪 Testing

### Create Account

Open:

``` text
/signup.html
```

Enter a name, unique email, and password of at least 6 characters.

Expected result:

``` text
Account created successfully
```

The user should appear in the MySQL `users` table.

### Login

Open:

``` text
/login.html
```

Enter registered credentials.

Expected flow:

``` text
Login successful
       ↓
JWT saved
       ↓
dashboard.html
```

### Wrong Credentials

Using an incorrect email/password should display an authentication error
and must not open the dashboard.

### Duplicate Email

Registering an existing email should return:

``` text
Email is already registered
```

## 🛡️ Security Components

### `SecurityConfig`

Configures public endpoints, protected endpoints, stateless sessions,
the authentication provider, and JWT filter.

### `PasswordEncoderConfig`

Provides the BCrypt password encoder.

``` java
@Bean
public PasswordEncoder passwordEncoder() {
    return new BCryptPasswordEncoder();
}
```

Only define this bean once.

### `AuthController`

Exposes:

``` text
/api/auth/signup
/api/auth/login
/api/auth/logout
```

### `AuthServiceImpl`

Handles registration, duplicate-email checking, password encoding,
authentication, database persistence, and JWT generation.

### `CustomUserDetailsService`

Loads users from MySQL for Spring Security.

### `JwtTokenProvider`

Generates, parses, and validates JWT tokens.

### `JwtAuthenticationFilter`

Reads the `Authorization: Bearer <token>` header and establishes
authentication for protected requests.

### `UserRepository`

Provides database operations including:

``` java
findByEmail()
existsByEmail()
```

## 🖥️ Dashboard

After successful authentication, the dashboard displays user-specific
information such as:

-   User name
-   Email
-   Account status
-   Authentication status
-   Role
-   Profile image
-   Secure session information
-   Sign-out option

## 👤 Profile

The profile page displays authenticated user information including:

-   Name
-   Email
-   Role
-   Account status
-   Authentication status

## 💡 Key Learning Outcomes

This project demonstrates practical knowledge of:

-   Java
-   Spring Boot
-   REST APIs
-   Spring Security
-   JWT authentication
-   BCrypt password hashing
-   AuthenticationManager
-   AuthenticationProvider
-   UserDetailsService
-   Spring Data JPA
-   Hibernate
-   MySQL
-   HTML/CSS/JavaScript integration
-   Frontend `fetch()` API
-   Form validation
-   Local storage
-   Protected application resources
-   Layered application architecture
-   Exception and authentication error handling

## 🔧 Common Troubleshooting

### `403 Forbidden`

Make sure authentication endpoints are public:

``` java
.requestMatchers("/api/auth/**").permitAll()
```

### Password Encoder Error

If Spring Security reports that no default password encoder is
configured, make sure a single BCrypt `PasswordEncoder` bean exists and
that registration uses:

``` java
passwordEncoder.encode(request.getPassword())
```

Do not define duplicate `passwordEncoder` beans.

### Login `400`

Check that the frontend JSON exactly matches `LoginRequest`:

``` json
{
  "email": "user@example.com",
  "password": "Password@123"
}
```

### Login `500`

Check the Spring Boot console. Common causes are database connectivity,
password encoder configuration, authentication-provider configuration,
or JWT configuration.

### Dashboard Does Not Open

After successful login, verify:

``` javascript
localStorage.getItem("authToken")
```

returns a JWT and that the login JavaScript redirects to:

``` javascript
window.location.href = "/dashboard.html";
```

Also ensure `dashboard.html` is under Spring Boot's static resources
directory.

## 🚀 Future Improvements

For a real production deployment, the project can be extended with:

-   Refresh tokens
-   Secure HttpOnly cookies
-   HTTPS
-   Email verification
-   Forgot/reset password
-   Login rate limiting
-   Account lockout
-   Role-based authorization
-   Audit logging
-   Centralized exception handling
-   Environment-based secrets
-   Flyway/Liquibase database migrations
-   Automated tests
-   CI/CD
-   Docker deployment
-   Production monitoring

## 👩‍💻 Author

**Sony**

B.Tech Computer Science Graduate

**Technical Focus:** Java • Spring Boot • Spring Security • JWT • MySQL
• HTML • CSS • JavaScript • REST APIs • Full-Stack Development

## ⭐ Project

If you find SecureAuth useful for learning or reference, consider giving
the GitHub repository a star.

For source code and additional projects, visit my GitHub profile.

## 📜 License

This project is intended for educational and portfolio purposes. Add an
appropriate open-source license before public redistribution.
