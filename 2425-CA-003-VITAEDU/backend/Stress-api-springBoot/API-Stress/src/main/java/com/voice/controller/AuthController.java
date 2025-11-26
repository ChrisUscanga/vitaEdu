package com.voice.controller;

import com.voice.dto.AuthResponse;
import com.voice.dto.UserAuthDTO;
import com.voice.dto.EstudianteRegistroDTO;
import com.voice.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody UserAuthDTO request) {
        return ResponseEntity.ok(authService.register(request));
    }

    @PostMapping("/register-estudiante")
    public ResponseEntity<AuthResponse> registerEstudiante(@RequestBody EstudianteRegistroDTO request) {
        return ResponseEntity.ok(authService.registerEstudiante(request));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody UserAuthDTO request) {
        return ResponseEntity.ok(authService.authenticate(request));
    }

    @PostMapping("/refresh")
    public ResponseEntity<String> refreshTokens() {
        return ResponseEntity.ok("Para refrescar tokens, haga login nuevamente");
    }
} 