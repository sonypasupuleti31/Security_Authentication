package com.auth.demo.controller;

import java.security.Principal;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.auth.demo.dto.UserResponse;
import com.auth.demo.service.UserService;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    private final UserService userService;

    public UserController(
            UserService userService) {

        this.userService = userService;
    }

    @GetMapping("/profile")
    public ResponseEntity<UserResponse> profile(
            Principal principal) {

        return ResponseEntity.ok(
            userService.getUserProfile(
                principal.getName()
            )
        );
    }

    @GetMapping("/dashboard")
    public ResponseEntity<String> dashboard(
            Principal principal) {

        return ResponseEntity.ok(
            "Welcome to the protected dashboard, "
            + principal.getName()
        );
    }
}