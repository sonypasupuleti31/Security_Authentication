package com.auth.demo.service;

import com.auth.demo.dto.AuthResponse;
import com.auth.demo.dto.LoginRequest;
import com.auth.demo.dto.SignupRequest;

public interface AuthService {

    AuthResponse registerUser(SignupRequest request);

    AuthResponse loginUser(LoginRequest request);
}