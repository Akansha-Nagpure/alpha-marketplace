package backend.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "orders")
public class Order {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	 private BigDecimal totalAmount;
	    private Integer totalItems;
	    private LocalDateTime orderDate;
	    private String status; // e.g., "PENDING", "COMPLETED"

	    // --- Standard No-Args Constructor ---
	    public Order() {}

	    // --- Parameterized Constructor ---
	    public Order(BigDecimal totalAmount, Integer totalItems, LocalDateTime orderDate, String status) {
	        this.totalAmount = totalAmount;
	        this.totalItems = totalItems;
	        this.orderDate = orderDate;
	        this.status = status;
	    }

	    // --- Getters and Setters ---
	    public Long getId() { return id; }
	    public void setId(Long id) { this.id = id; }

	    public BigDecimal getTotalAmount() { return totalAmount; }
	    public void setTotalAmount(BigDecimal totalAmount) { this.totalAmount = totalAmount; }

	    public Integer getTotalItems() { return totalItems; }
	    public void setTotalItems(Integer totalItems) { this.totalItems = totalItems; }

	    public LocalDateTime getOrderDate() { return orderDate; }
	    public void setOrderDate(LocalDateTime orderDate) { this.orderDate = orderDate; }

	    public String getStatus() { return status; }
	    public void setStatus(String status) { this.status = status; }
	

}
