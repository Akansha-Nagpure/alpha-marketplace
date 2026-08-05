package backend.controller;

import backend.model.Product;
import backend.repository.ProductRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@RestController
@RequestMapping("api/products")

public class ProductController {
	
	private final ProductRepository productRepository;
	
	// contructor injection
	public ProductController(ProductRepository productRepository){
		this.productRepository = productRepository;
	}
	
	@GetMapping
	public List<Product> getAllProducts(){
		return productRepository.findAll();
	}

}
