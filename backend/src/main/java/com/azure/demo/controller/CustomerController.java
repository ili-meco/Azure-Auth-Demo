package com.azure.demo.controller;

import com.azure.demo.model.Customer;
import com.azure.demo.service.CustomerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/customers")
@CrossOrigin(origins = "*")
public class CustomerController {

    @Autowired
    private CustomerService customerService;

    @GetMapping
    @PreAuthorize("hasAuthority('SCOPE_User.Read')")
    public ResponseEntity<List<Customer>> getAllCustomers(@AuthenticationPrincipal Jwt jwt) {
        List<Customer> customers = customerService.getAllCustomers();
        return ResponseEntity.ok(customers);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAuthority('SCOPE_User.Read')")
    public ResponseEntity<Customer> getCustomerById(@PathVariable Long id, @AuthenticationPrincipal Jwt jwt) {
        Optional<Customer> customer = customerService.getCustomerById(id);
        return customer.map(ResponseEntity::ok)
                      .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/onboard")
    @PreAuthorize("hasAuthority('SCOPE_User.Read')")
    public ResponseEntity<?> onboardCustomer(@RequestBody Customer customer, @AuthenticationPrincipal Jwt jwt) {
        try {
            // Get user information from JWT token
            String userEmail = jwt.getClaimAsString("preferred_username");
            String userName = jwt.getClaimAsString("name");
            
            Customer savedCustomer = customerService.onboardCustomer(customer);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedCustomer);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('SCOPE_User.Read')")
    public ResponseEntity<Customer> updateCustomer(@PathVariable Long id, @RequestBody Customer customer, @AuthenticationPrincipal Jwt jwt) {
        Optional<Customer> existingCustomer = customerService.getCustomerById(id);
        if (existingCustomer.isPresent()) {
            customer.setId(id);
            Customer updatedCustomer = customerService.saveCustomer(customer);
            return ResponseEntity.ok(updatedCustomer);
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('SCOPE_User.Read')")
    public ResponseEntity<Void> deleteCustomer(@PathVariable Long id, @AuthenticationPrincipal Jwt jwt) {
        Optional<Customer> customer = customerService.getCustomerById(id);
        if (customer.isPresent()) {
            customerService.deleteCustomer(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
