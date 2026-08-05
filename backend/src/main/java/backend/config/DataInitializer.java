package backend.config;

import backend.model.Product;
import backend.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import java.math.BigDecimal;

@Component
public class DataInitializer implements CommandLineRunner{

	 private final ProductRepository productRepository;

	    // Constructor Injection (Industry Standard for dependency injection)
	    public DataInitializer(ProductRepository productRepository) {
	        this.productRepository = productRepository;
	    }

	    @Override
	    public void run(String... args) throws Exception {
	        // Only seed data if the database table is completely empty
	        if (productRepository.count() == 0) {
	            System.out.println("🌱 Seeding database with mock marketplace products...");

	            productRepository.save(new Product("Alpha Gaming Laptop", "High performance dev machine", new BigDecimal("89999.00"), 10));
	            productRepository.save(new Product("Wireless Ergonomic Mouse", "Comfortable office setup accessory", new BigDecimal("1499.00"), 50));
	            productRepository.save(new Product("Mechanical Keyboard", "RGB backlit clicky typing tool", new BigDecimal("4500.00"), 25));

	            System.out.println("✅ Database seeding complete!");
	        }
	    }
}
