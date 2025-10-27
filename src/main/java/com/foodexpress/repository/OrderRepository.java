package com.foodexpress.repository;

import com.foodexpress.model.Order;
import com.foodexpress.model.User; // Import User
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List; // Import List

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    // Method to find all orders for a specific user, ordered by timestamp descending
    List<Order> findByUserOrderByOrderTimestampDesc(User user);
}