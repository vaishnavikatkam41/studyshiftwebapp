package com.studyshift.backend.service;

import com.studyshift.backend.dto.AuthDtos;
import com.studyshift.backend.model.AppUser;
import com.studyshift.backend.model.Role;
import com.studyshift.backend.repository.AppUserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AuthService {

    private final AppUserRepository appUserRepository;

    public AuthService(AppUserRepository appUserRepository) {
        this.appUserRepository = appUserRepository;
    }

    public AuthDtos.LoginResponse login(AuthDtos.LoginRequest request) {
        AppUser user = appUserRepository.findById(request.username().trim())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid username or password"));

        Role requestedRole;
        try {
            requestedRole = Role.valueOf(request.role().trim().toUpperCase());
        } catch (IllegalArgumentException exception) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid role");
        }

        if (!user.getPassword().equals(request.password()) || user.getRole() != requestedRole) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid username or password");
        }

        return new AuthDtos.LoginResponse(user.getUsername(), user.getRole().name().toLowerCase());
    }
}
