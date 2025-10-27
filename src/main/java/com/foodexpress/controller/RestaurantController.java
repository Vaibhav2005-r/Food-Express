package com.foodexpress.controller;

import com.foodexpress.model.Restaurant;
import com.foodexpress.repository.RestaurantRepository;
import jakarta.annotation.PostConstruct;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class RestaurantController {

    @Autowired
    private RestaurantRepository restaurantRepository;

    @GetMapping("/restaurants")
    public ResponseEntity<List<Restaurant>> getAllRestaurants() {
        List<Restaurant> restaurants = restaurantRepository.findAll();
        return ResponseEntity.ok(restaurants);
    }

    @PostMapping("/restaurants")
    public ResponseEntity<Restaurant> addRestaurant(@Valid @RequestBody Restaurant restaurant) {
        // In a real app, check for ADMIN role here
        restaurant.setId(null);
        Restaurant savedRestaurant = restaurantRepository.save(restaurant);
        return new ResponseEntity<>(savedRestaurant, HttpStatus.CREATED);
    }

    @GetMapping("/restaurants/search")
    public ResponseEntity<List<Restaurant>> searchRestaurants(@RequestParam("query") String query) {
        List<Restaurant> restaurants = restaurantRepository.findByNameContainingIgnoreCaseOrCuisineContainingIgnoreCase(query, query);
        return ResponseEntity.ok(restaurants);
    }

    // --- UPDATED @PostConstruct Method ---
    // Runs once when the server starts and adds sample data.
    @PostConstruct
    public void addSampleData() {
        // Clear the database first to avoid duplicates on restart
        restaurantRepository.deleteAll();
        System.out.println("--- Cleared existing restaurant data ---");

        // Add all 18 sample restaurants
        restaurantRepository.saveAll(List.of(
            new Restaurant(null, "Tony's Pizza Palace", "Pizza, Italian", "⭐ 4.5", "30-40 min", "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGl6emF8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900", "Pizza"),
            new Restaurant(null, "Burger Barn", "Burgers, American, Fast Food", "⭐ 4.2", "25-35 min", "https://images.unsplash.com/photo-1550547660-d9450f859349?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YnVyZ2VyfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=900", "Burgers"),
            new Restaurant(null, "Sakura Sushi", "Sushi, Japanese", "⭐ 4.8", "40-50 min", "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2h1c2hpfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=900", "Sushi"),
            new Restaurant(null, "The Pasta Project", "Pasta, Italian", "⭐ 4.6", "35-45 min", "https://images.unsplash.com/photo-1611270629569-8b357cb88da9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cGFzdGF8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900", "Pasta"),
            new Restaurant(null, "Green Leaf Salads", "Salads, Healthy", "⭐ 4.7", "20-30 min", "https://plus.unsplash.com/premium_photo-1690561082636-06237f98bfab?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Z3JlZWslMjBzYWxhZHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=900", "Salads"),
            new Restaurant(null, "Sweet Tooth Confections", "Desserts, Bakery", "⭐ 4.9", "30-40 min", "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y2hvY29sYXRlJTIwY2FrZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60", "Deserts"),
            new Restaurant(null, "Firehouse Pizzeria", "Pizza, Wings", "⭐ 4.3", "35-45 min", "https://images.unsplash.com/photo-1571757392712-7c1052de7ce5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGl6emVyaWF8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900", "Pizza"),
            new Restaurant(null, "Grill Masters", "Burgers, American", "⭐ 4.4", "30-40 min", "https://images.unsplash.com/photo-1606149059549-6042addafc5a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y2hpY2tlbiUyMGJ1cmdlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=900", "Burgers"),
            new Restaurant(null, "Tokyo Bites", "Sushi, Japanese", "⭐ 4.5", "45-55 min", "https://images.unsplash.com/photo-1615361200098-9e630ec29b4e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8c2h1c2hpfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=900", "Sushi"),
            new Restaurant(null, "Nonna's Kitchen", "Pasta, Homeland", "⭐ 4.7", "40-50 min", "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGFzdGF8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900", "Pasta"),
            new Restaurant(null, "Crisp & Fresh", "Salads, Soups, Healthy", "⭐ 4.3", "25-35 min", "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2Flc2FyJTIwc2FsYWR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60", "Salads"),
            new Restaurant(null, "The Ice Cream Shop", "Desserts, Ice Cream", "⭐ 4.8", "15-25 min", "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aWNlJTIwY3JlYW18ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60", "Deserts"),
            new Restaurant(null, "Pizza Pronto", "Pizza, Fast Food", "⭐ 4.1", "25-35 min", "https://images.unsplash.com/photo-1664309641932-0e03e0771b97?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fG1hcmdhcml0YSUyMHBpenphfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=900", "Pizza"),
            new Restaurant(null, "The Good Burger", "Burgers, Vegan", "⭐ 4.6", "30-40 min", "https://images.unsplash.com/photo-1626414375186-12406f7e95f1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8dmVnZ2llJTIwYnVyZ2VyfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=900", "Burgers"),
            new Restaurant(null, "Kyoto Lounge", "Sushi, Japanese, Fusion", "⭐ 4.7", "50-60 min", "https://plus.unsplash.com/premium_photo-1668143358351-b20146dbcc02?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c2h1c2hpfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=900", "Sushi"),
            new Restaurant(null, "Little Italy", "Pasta, Pizza, Italian", "⭐ 4.5", "40-50 min", "https://plus.unsplash.com/premium_photo-1664472619078-9db415ebef44?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGFzdGF8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900", "Pasta"),
            new Restaurant(null, "Salad Day", "Salads, Healthy, Vegan", "⭐ 4.4", "30-40 min", "https://plus.unsplash.com/premium_photo-1673590981774-d9f534e0c617?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2FsYWR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900", "Salads"),
            new Restaurant(null, "Cupcake Corner", "Desserts, Bakery, Coffee", "⭐ 4.7", "25-35 min", "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y3VwY2FrZXN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60", "Deserts")
        ));

        System.out.println("--- Sample restaurant data (18 items) added to database ---");
    }
}