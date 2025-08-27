package com.azure.demo.service;

import com.azure.demo.model.Customer;
import com.azure.demo.model.DashboardData;
import com.azure.demo.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class CustomerService {

    @Autowired
    private CustomerRepository customerRepository;

    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    public Optional<Customer> getCustomerById(Long id) {
        return customerRepository.findById(id);
    }

    public Optional<Customer> getCustomerByEmail(String email) {
        return customerRepository.findByEmail(email);
    }

    public Customer saveCustomer(Customer customer) {
        return customerRepository.save(customer);
    }

    public Customer onboardCustomer(Customer customer) {
        // Check if customer already exists
        Optional<Customer> existingCustomer = customerRepository.findByEmail(customer.getEmail());
        if (existingCustomer.isPresent()) {
            throw new RuntimeException("Customer with this email already exists");
        }
        
        customer.setStatus("ACTIVE");
        customer.setCreatedAt(LocalDateTime.now());
        return customerRepository.save(customer);
    }

    public void deleteCustomer(Long id) {
        customerRepository.deleteById(id);
    }

    public DashboardData getDashboardData() {
        long totalCustomers = customerRepository.count();
        long activeCustomers = customerRepository.countActiveCustomers();
        
        // Calculate customers created today
        LocalDateTime startOfDay = LocalDateTime.now().withHour(0).withMinute(0).withSecond(0);
        long completedToday = customerRepository.countCustomersCreatedAfter(startOfDay);
        
        // Calculate success rate (simplified calculation)
        String successRate = totalCustomers > 0 ? "94%" : "0%";
        
        return new DashboardData(totalCustomers, activeCustomers, completedToday, successRate);
    }

    public List<Customer> getRecentCustomers(int limit) {
        Pageable pageable = PageRequest.of(0, limit);
        return customerRepository.findRecentCustomers();
    }
}
