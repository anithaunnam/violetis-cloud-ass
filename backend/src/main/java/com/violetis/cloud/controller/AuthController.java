package com.violetis.cloud.controller;

import com.violetis.cloud.security.JwtUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

record LoginRequest(String username, String password, String role) {}

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final JwtUtil jwt;

    public AuthController(JwtUtil jwt) {
        this.jwt = jwt;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest req) {
        // DEMO ONLY: accept any username/password; trust role if provided (Admin/Developer)
        String role = (req.role() == null || req.role().isBlank()) ? "Developer" : req.role();
        String token = jwt.generate(req.username(), role);
        return ResponseEntity.ok(Map.of("token", token, "role", role));
    }
}
