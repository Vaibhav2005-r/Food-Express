package com.foodexpress.model;

import jakarta.persistence.*;
import lombok.Data; // From the Lombok dependency

@Data // Automatically creates getters, setters, and .toString()
@Entity // Tells Spring this is a database table
@Table(name = "users") // The table will be named "users"
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String username;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String password;

    // We don't need to write getUsername(), setUsername(), etc.
    // @Data handles all of that for us.
}