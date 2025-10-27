package com.foodexpress.payload;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor // <-- YOU ARE MISSING THIS ANNOTATION
public class LoginResponse {
    private String token;
    private String username;
}