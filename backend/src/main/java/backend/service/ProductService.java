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
}
