package com.foodexpress.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor; // We'll add this for convenience
import lombok.AllArgsConstructor; // and this

@Data
@Entity
@Table(name = "restaurants")
@NoArgsConstructor // Creates a no-argument constructor
@AllArgsConstructor // Creates a constructor with all arguments
public class Restaurant {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String cuisine; // e.g., "Pizza, Italian"
    private String rating; // e.g., "⭐ 4.5"
    private String deliveryTime; // e.g., "30-40 min"
    private String imageUrl;
    private String category; // e.g., "Pizza", "Burgers"
}