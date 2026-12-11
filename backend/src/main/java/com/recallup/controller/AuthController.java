package com.recallup.controller;

import com.recallup.model.User;
import com.recallup.repository.UserRepository;
import com.recallup.security.JwtService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.http.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final UserRepository users;
    private final PasswordEncoder encoder;
    private final JwtService jwt;

    public AuthController(UserRepository u, PasswordEncoder e, JwtService j) {
        users = u;
        encoder = e;
        jwt = j;
    }

    public record RegisterRequest(@NotBlank String name, @Email @NotBlank String email,
            @Size(min = 6) String password) {
    }

    public record LoginRequest(@Email String email, @NotBlank String password) {
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody RegisterRequest r) {
        if (users.findByEmail(r.email()).isPresent())
            return ResponseEntity.badRequest().body(Map.of("message", "Email already registered"));
        User u = new User();
        u.setName(r.name());
        u.setEmail(r.email().toLowerCase());
        u.setPassword(encoder.encode(r.password()));
        users.save(u);
        return ResponseEntity.ok(Map.of("token", jwt.generate(u.getEmail(), u.getRole()), "name", u.getName(), "email",
                u.getEmail(), "role", u.getRole()));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest r) {
        User u = users.findByEmail(r.email().toLowerCase()).orElse(null);
        if (u == null || !encoder.matches(r.password(), u.getPassword()) || !u.isActive())
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", "Invalid credentials or inactive account"));
        return ResponseEntity.ok(Map.of("token", jwt.generate(u.getEmail(), u.getRole()), "name", u.getName(), "email",
                u.getEmail(), "role", u.getRole()));
    }
}
