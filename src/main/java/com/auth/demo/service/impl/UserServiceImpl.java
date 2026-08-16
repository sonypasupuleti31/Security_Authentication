package com.auth.demo.service.impl;

import org.springframework.stereotype.Service;

import com.auth.demo.dto.UserResponse;
import com.auth.demo.entity.User;
import com.auth.demo.repository.UserRepository;
import com.auth.demo.service.UserService;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    public UserServiceImpl(
            UserRepository userRepository) {

        this.userRepository = userRepository;
    }

    @Override
    public UserResponse getUserProfile(
            String email) {

        User user =
            userRepository.findByEmail(email)
                .orElseThrow(() ->
                    new RuntimeException(
                        "User not found"
                    )
                );

        return new UserResponse(
            user.getId(),
            user.getName(),
            user.getEmail(),
            user.getRole()
        );
    }
}