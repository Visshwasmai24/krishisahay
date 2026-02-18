package com.krishisahay.backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.krishisahay.backend.service.AuthService;
import com.krishisahay.backend.model.User;
import com.krishisahay.backend.security.JwtUtil;
import com.krishisahay.backend.dto.AuthResponse;
import com.krishisahay.backend.dto.LoginRequest;
import com.krishisahay.backend.dto.RegisterRequest;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    // REGISTER
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        try {
            User user = authService.register(
                    request.getName(),
                    request.getEmail(),
                    request.getPassword(),
                    request.getRole()
            );
            return ResponseEntity.ok(user);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // LOGIN
@PostMapping("/login")
public AuthResponse login(@RequestBody LoginRequest request) {

    User user = authService.login(
            request.getEmail(),
            request.getPassword()
    );

    String token = JwtUtil.generateToken(
            user.getEmail(),
            user.getRole().name()
    );

    return new AuthResponse(token, user.getRole().name());
}
}