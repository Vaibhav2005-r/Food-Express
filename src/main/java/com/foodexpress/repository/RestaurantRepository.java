package com.foodexpress.repository;

import com.foodexpress.model.Restaurant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List; // <-- Add this import

@Repository
public interface RestaurantRepository extends JpaRepository<Restaurant, Long> {

    // --- NEW METHOD ---
    // Spring Data JPA will automatically create the query based on the method name
    // Finds restaurants where the name OR cuisine contains the query string (case-insensitive)
    List<Restaurant> findByNameContainingIgnoreCaseOrCuisineContainingIgnoreCase(String nameQuery, String cuisineQuery);

}