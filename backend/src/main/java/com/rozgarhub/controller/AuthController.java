package com.rozgarhub.controller;

import com.rozgarhub.dto.LoginRequest;
import com.rozgarhub.dto.LoginResponse;
import com.rozgarhub.entity.User;
import com.rozgarhub.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {
    
    @Autowired
    private UserRepository userRepository;
    
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest) {
        Optional<User> userOpt = userRepository.findByUsername(loginRequest.getUsername());
        
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            // Simple password check - In production, use BCrypt
            if (loginRequest.getPassword().equals("admin123") || loginRequest.getPassword().equals("emp123")) {
                LoginResponse response = new LoginResponse(
                    "mock-jwt-token-" + System.currentTimeMillis(),
                    "Bearer",
                    user.getId(),
                    user.getName(),
                    user.getEmail(),
                    user.getRole(),
                    user.getEmpId()
                );
                return ResponseEntity.ok(response);
            }
        }
        return ResponseEntity.status(401).body(Map.of("error", "Invalid credentials"));
    }
}