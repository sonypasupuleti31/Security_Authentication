package com.auth.demo.service.impl;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.auth.demo.dto.AuthResponse;
import com.auth.demo.dto.LoginRequest;
import com.auth.demo.dto.SignupRequest;
import com.auth.demo.entity.User;
import com.auth.demo.repository.UserRepository;
import com.auth.demo.security.JwtTokenProvider;
import com.auth.demo.service.AuthService;

@Service
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider jwtTokenProvider;

    public AuthServiceImpl(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            AuthenticationManager authenticationManager,
            JwtTokenProvider jwtTokenProvider) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager =
                authenticationManager;
        this.jwtTokenProvider =
                jwtTokenProvider;
    }

    @Override
    public AuthResponse registerUser(
            SignupRequest request) {

        if (userRepository.existsByEmail(
                request.getEmail())) {

            throw new IllegalArgumentException(
                "Email is already registered"
            );
        }

        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());

        user.setPassword(
            passwordEncoder.encode(
                request.getPassword()
            )
        );

        user.setRole("USER");

        User saved =
                userRepository.save(user);

        String token =
                jwtTokenProvider.generateToken(
                    saved.getEmail()
                );

        return new AuthResponse(
            token,
            saved.getId(),
            saved.getName(),
            saved.getEmail(),
            saved.getRole()
        );
    }

    @Override
    public AuthResponse loginUser(
            LoginRequest request) {

        authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(
                request.getEmail(),
                request.getPassword()
            )
        );

        User user =
            userRepository.findByEmail(
                request.getEmail()
            ).orElseThrow(() ->
                new IllegalArgumentException(
                    "User not found"
                )
            );

        String token =
            jwtTokenProvider.generateToken(
                user.getEmail()
            );

        return new AuthResponse(
            token,
            user.getId(),
            user.getName(),
            user.getEmail(),
            user.getRole()
        );
    }
}