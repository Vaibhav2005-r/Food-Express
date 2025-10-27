package com.foodexpress.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;

@Data
@Entity
@Table(name = "order_items")
@NoArgsConstructor
public class OrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne // Many items belong to one order
    @JoinColumn(name = "order_id", nullable = false)
    private Order order; // Link back to the Order

    @Column(nullable = false)
    private String itemName;

    @Column(nullable = false)
    private int quantity;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal pricePerItem; // Price at the time of order

    @Column // Optional: Store the restaurant name for display
    private String restaurantName;

    // Constructor for convenience (optional)
    public OrderItem(String itemName, int quantity, BigDecimal pricePerItem, String restaurantName) {
        this.itemName = itemName;
        this.quantity = quantity;
        this.pricePerItem = pricePerItem;
        this.restaurantName = restaurantName;
    }
}