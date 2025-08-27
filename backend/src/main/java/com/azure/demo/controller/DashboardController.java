package com.azure.demo.controller;

import com.azure.demo.model.DashboardData;
import com.azure.demo.service.CustomerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "*")
public class DashboardController {

    @Autowired
    private CustomerService customerService;

    @GetMapping
    @PreAuthorize("hasAuthority('SCOPE_User.Read')")
    public ResponseEntity<DashboardData> getDashboardData(@AuthenticationPrincipal Jwt jwt) {
        DashboardData dashboardData = customerService.getDashboardData();
        return ResponseEntity.ok(dashboardData);
    }
}
