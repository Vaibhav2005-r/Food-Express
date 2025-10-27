package com.foodexpress.controller;

import com.foodexpress.config.JwtUtil; // 1. IMPORT
import com.foodexpress.model.User;
import com.foodexpress.payload.LoginRequest;
import com.foodexpress.payload.LoginResponse; // 2. IMPORT
import com.foodexpress.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private JwtUtil jwtUtil; // 3. INJECT THE JWT UTIL

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody User user) {
        
        if (userRepository.findByUsername(user.getUsername()).isPresent()) {
            return new ResponseEntity<>("Username is already taken!", HttpStatus.BAD_REQUEST);
        }
        
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        userRepository.save(user);

        return new ResponseEntity<>("User registered successfully!", HttpStatus.CREATED);
    }
    
    
    // 4. THIS METHOD IS NOW UPDATED
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody LoginRequest loginRequest) {
        
        Optional<User> userOptional = userRepository.findByUsername(loginRequest.getUsername());
        
        if (userOptional.isEmpty()) {
            return new ResponseEntity<>("Invalid username or password.", HttpStatus.UNAUTHORIZED);
        }
        
        User user = userOptional.get();
        
        if (passwordEncoder.matches(loginRequest.getPassword(), user.getPassword())) {
            
            // --- SUCCESS! CREATE TOKEN ---
            String token = jwtUtil.generateToken(user);
            
            // Return the token and username in a JSON object
            LoginResponse response = new LoginResponse(token, user.getUsername());
            return ResponseEntity.ok(response);
            
        } else {
            return new ResponseEntity<>("Invalid username or password.", HttpStatus.UNAUTHORIZED);
        }
    }
}