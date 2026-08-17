package backend.service;

import backend.model.Order;
import backend.repository.OrderRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.math.BigDecimal;

@Service
public class OrderService {

    private final OrderRepository orderRepository;

    public OrderService(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    // Business Logic: Validate transaction dimensions and record order
    public Order placeOrder(Order order) {
        if (order.getTotalAmount() == null || order.getTotalAmount().compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Order processing failed: Total amount must be positive.");
        }
        if (order.getTotalItems() == null || order.getTotalItems() <= 0) {
            throw new IllegalArgumentException("Order processing failed: Item count must be greater than zero.");
        }

        // Apply background system timestamps dynamically
        order.setOrderDate(LocalDateTime.now());
        order.setStatus("COMPLETED");

        return orderRepository.save(order);
    }
}
