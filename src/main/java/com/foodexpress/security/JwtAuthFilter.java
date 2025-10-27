package com.foodexpress.security;

import com.foodexpress.config.JwtUtil;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService; // We will create this next
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
public class JwtAuthFilter extends OncePerRequestFilter {

    private static final Logger logger = LoggerFactory.getLogger(JwtAuthFilter.class);

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserDetailsService userDetailsService; // Spring Security needs this

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {
        
        logger.info("JwtAuthFilter processing request for: {}", request.getRequestURI()); // Log the requested URL

        try {
            String jwt = parseJwt(request);
            
            if (jwt != null) {
                logger.info("Found JWT token: {}", jwt); // Log if token is found
                
                boolean isValid = jwtUtil.validateToken(jwt);
                logger.info("Token validation result: {}", isValid); // Log validation result

                if (isValid) {
                    String username = jwtUtil.getUsernameFromToken(jwt);
                    logger.info("Username extracted from token: {}", username); // Log extracted username

                    // Check if user is already authenticated (important!)
                    if (SecurityContextHolder.getContext().getAuthentication() == null) {
                        logger.info("Security context is null, attempting to load user details...");
                        
                        UserDetails userDetails = userDetailsService.loadUserByUsername(username);
                        logger.info("User details loaded successfully for: {}", username); // Log successful user load

                        UsernamePasswordAuthenticationToken authentication =
                                new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());

                        authentication.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));

                        // Set the authentication in the security context
                        SecurityContextHolder.getContext().setAuthentication(authentication);
                        logger.info("Authentication set in SecurityContextHolder for user: {}", username); // Log successful authentication set
                    
                    } else {
                        logger.info("User already authenticated: {}", SecurityContextHolder.getContext().getAuthentication().getName());
                    }
                }
            } else {
                 logger.info("No JWT token found in Authorization header."); // Log if no token found
            }
        } catch (Exception e) {
            // Log any exceptions during the filter process
            logger.error("Cannot set user authentication: {}", e.getMessage(), e); 
        }

        filterChain.doFilter(request, response); // Continue the filter chain
        logger.info("JwtAuthFilter finished processing request for: {}", request.getRequestURI()); // Log filter completion
    }
    // Helper method to extract the token from the "Authorization: Bearer <token>" header
    private String parseJwt(HttpServletRequest request) {
        String headerAuth = request.getHeader("Authorization");

        if (StringUtils.hasText(headerAuth) && headerAuth.startsWith("Bearer ")) {
            return headerAuth.substring(7); // Return only the token part
        }
        return null;
    }
}