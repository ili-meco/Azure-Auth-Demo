package com.azure.demo.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class AuthController {

    @GetMapping("/public/health")
    public ResponseEntity<Map<String, String>> healthCheck() {
        Map<String, String> response = new HashMap<>();
        response.put("status", "OK");
        response.put("message", "Azure Auth Backend is running");
        return ResponseEntity.ok(response);
    }

    @GetMapping("/user/profile")
    public ResponseEntity<Map<String, Object>> getUserProfile(@AuthenticationPrincipal Jwt jwt) {
        Map<String, Object> userProfile = new HashMap<>();
        userProfile.put("id", jwt.getClaimAsString("oid"));
        userProfile.put("name", jwt.getClaimAsString("name"));
        userProfile.put("email", jwt.getClaimAsString("preferred_username"));
        userProfile.put("roles", jwt.getClaimAsStringList("roles"));
        userProfile.put("tenant", jwt.getClaimAsString("tid"));
        
        return ResponseEntity.ok(userProfile);
    }
}
