package com.foodexpress.config;

import com.foodexpress.security.JwtAuthFilter; // 1. IMPORT THE FILTER
import org.springframework.beans.factory.annotation.Autowired; // 2. IMPORT AUTOWIRED
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod; // 3. IMPORT HTTPMETHOD
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy; // 4. IMPORT SESSION POLICY
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter; // 5. IMPORT FILTER POSITION

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Autowired // 6. INJECT OUR FILTER
    private JwtAuthFilter jwtAuthFilter;

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable())
            .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(authz -> authz
                // Allow public access
                .requestMatchers("/api/auth/**", "/api/restaurants", "/api/restaurants/search").permitAll()
                // Require authentication for POSTING restaurants and GETTING order history
                .requestMatchers(HttpMethod.POST, "/api/restaurants").authenticated() // Keep if needed, or change to hasRole("ADMIN")
                .requestMatchers("/api/orders/my-history").authenticated() // <-- ADD THIS LINE
                // Any other request must be authenticated
                .anyRequest().authenticated()
            )
            .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}