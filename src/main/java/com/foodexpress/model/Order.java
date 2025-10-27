package com.foodexpress.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime; // For timestamp
import java.util.ArrayList;
import java.util.List;
import java.math.BigDecimal; // For precise currency values

@Data
@Entity
@Table(name = "orders") // Use "orders" as table name (order is often a reserved SQL keyword)
@NoArgsConstructor
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne // Many orders can belong to one user
    @JoinColumn(name = "user_id", nullable = false)
    private User user; // Link to the user who placed the order

    @Column(nullable = false)
    private LocalDateTime orderTimestamp; // When the order was placed

    @Column(nullable = false, precision = 10, scale = 2) // Precision for currency
    private BigDecimal totalAmount;

    // One order can have many items. CascadeType.ALL means if order is deleted, items are too.
    // mappedBy = "order" links this to the 'order' field in OrderItem.
    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, fetch = FetchType.EAGER, orphanRemoval = true)
    private List<OrderItem> items = new ArrayList<>();

    // Constructor for convenience (optional)
    public Order(User user, LocalDateTime orderTimestamp, BigDecimal totalAmount) {
        this.user = user;
        this.orderTimestamp = orderTimestamp;
        this.totalAmount = totalAmount;
    }

    // Helper method to add items consistently (optional but good practice)
    public void addItem(OrderItem item) {
        items.add(item);
        item.setOrder(this);
    }
}