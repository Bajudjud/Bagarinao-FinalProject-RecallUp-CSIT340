package com.recallup.controller;

import com.recallup.repository.UserRepository;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/admin")
public class AdminController {
    private final UserRepository users;

    public AdminController(UserRepository u) {
        users = u;
    }

    @GetMapping("/users")
    @PreAuthorize("hasRole('ADMIN')")
    public List<Map<String, Object>> all() {
        return users
                .findAll().stream().map(u -> Map.<String, Object>of("id", u.getId(), "name", u.getName(), "email",
                        u.getEmail(), "role", u.getRole(), "active", u.isActive(), "createdAt", u.getCreatedAt()))
                .toList();
    }

    @PatchMapping("/users/{id}/active")
    @PreAuthorize("hasRole('ADMIN')")
    public Map<String, Object> active(@PathVariable Long id, @RequestBody Map<String, Boolean> b) {
        var u = users.findById(id).orElseThrow();
        u.setActive(b.get("active"));
        users.save(u);
        return Map.of("id", u.getId(), "active", u.isActive());
    }
}
