package com.recallup.service;

import com.recallup.model.User;
import com.recallup.repository.UserRepository;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
public class CurrentUser {
    private final UserRepository repo;

    public CurrentUser(UserRepository r) {
        repo = r;
    }

    public User get() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return repo.findByEmail(email).orElseThrow();
    }
}
