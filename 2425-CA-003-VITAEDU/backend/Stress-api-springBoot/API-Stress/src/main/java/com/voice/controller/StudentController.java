package com.voice.controller;

import com.voice.dto.AuthResponse;
import com.voice.dto.Response;
import com.voice.dto.StudentRegistrationDTO;
import com.voice.dto.UserAuthDTO;
import com.voice.service.AuthService;
import com.voice.service.StudentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/estudiante")
@RequiredArgsConstructor
public class StudentController {

    private final AuthService authService;
    private final StudentService studentService;

    @PostMapping("/register")
    public ResponseEntity<Response> register(@Valid @RequestBody StudentRegistrationDTO request) {
        return ResponseEntity.ok(studentService.registerStudent(request));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody UserAuthDTO request) {
        return ResponseEntity.ok(authService.authenticate(request));
    }
} 