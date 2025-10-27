package com.foodexpress;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class FoodExpressApplication {

    public static void main(String[] args) {
        // This line tells Spring Boot to start the web server
        SpringApplication.run(FoodExpressApplication.class, args);
        System.out.println("\n*** Food Express Backend is running! ***\n");
    }

}