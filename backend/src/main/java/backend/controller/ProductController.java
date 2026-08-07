package backend.controller;

import backend.model.Product;
import backend.service.ProductService;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.DeleteMapping;
import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:5173")  // allows our react app to talk to this api perfectly

public class ProductController {
	
	private final ProductService productService;
	
	// constructor injection
	public ProductController(ProductService productService){
		//this.productRepository = null;
		this.productService = productService;
	}
	
	@GetMapping
    public List<Product> getAllProducts() {
        return productService.getAllProducts();
    }
	
	@GetMapping("/{id}")
	public Product getProductById(@PathVariable Long id){
		return productService.getProductById(id);
	}
	
	@PostMapping
	public Product createProduct(@RequestBody Product product) {
		return productService.createProduct(product);
	}
	
	@DeleteMapping("/{id}")
	public org.springframework.http.ResponseEntity<Void> deleteProduct(@PathVariable Long id){
		productService.deleteProduct(id);
		return org.springframework.http.ResponseEntity.noContent().build();
	}

}
