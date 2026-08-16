package com.auth.demo.service;

import com.auth.demo.dto.UserResponse;

public interface UserService {

    UserResponse getUserProfile(String email);
}