package backend.service;

import backend.model.Product;
import backend.repository.ProductRepository;
import backend.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ProductService {
	private final ProductRepository productRepository;

    // Constructor Injection
    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    // Business Logic: Fetch all available products
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    // Business Logic: Fetch a single product by ID, throw custom error if missing
    public Product getProductById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with ID: " + id));
    }
    
 // Business Logic: Save a brand new product securely into PostgreSQL
    public Product createProduct(Product product) {
        // Enforce basic business rule safeguards before saving
        if (product.getName() == null || product.getName().trim().isEmpty()) {
            throw new IllegalArgumentException("Product name cannot be empty or blank.");
        }
        if (product.getPrice() == null || product.getPrice().compareTo(java.math.BigDecimal.ZERO) < 0) {
            throw new IllegalArgumentException("Product price must be a valid positive amount.");
        }
        
        return productRepository.save(product);
    }
    
    public void deleteProduct(Long id) {
    	Product product = productRepository.findById(id)
    			.orElseThrow(() -> new ResourceNotFoundException("Cannot delete. Product not found with ID: " +id));
    	
    	productRepository.delete(product);
    }
}
