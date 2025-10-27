package com.foodexpress.controller;

import com.foodexpress.model.Order;
import com.foodexpress.model.User;
import com.foodexpress.repository.OrderRepository;
import com.foodexpress.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication; // To get current user
import org.springframework.security.core.context.SecurityContextHolder; // To get current user
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders") // Base path for order-related requests
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private UserRepository userRepository; // Need this to find the User object

    // Endpoint to get the current user's order history
    @GetMapping("/my-history")
    public ResponseEntity<List<Order>> getMyOrderHistory() {
        // 1. Get the username of the currently logged-in user
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated() || "anonymousUser".equals(authentication.getName())) {
            // Should not happen if endpoint is secured correctly, but good practice
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        String username = authentication.getName();

        // 2. Find the User object from the username
        User currentUser = userRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("User not found for order history: " + username)); // Should not happen if token is valid

        // 3. Fetch orders for this user from the repository
        List<Order> orders = orderRepository.findByUserOrderByOrderTimestampDesc(currentUser);

        // 4. Return the list of orders
        return ResponseEntity.ok(orders);
    }

    // We will add the POST endpoint for creating orders later
}