package com.example.inventory.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.inventory.dto.ProductRequest;
import com.example.inventory.dto.ProductResponse;
import com.example.inventory.exception.BusinessException;
import com.example.inventory.exception.ResourceNotFoundException;
import com.example.inventory.model.Category;
import com.example.inventory.model.Product;
import com.example.inventory.model.Supplier;
import com.example.inventory.repository.ProductRepository;

@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final CategoryService categoryService;
    private final SupplierService supplierService;

    public ProductService(ProductRepository productRepository, CategoryService categoryService,
                          SupplierService supplierService) {
        this.productRepository = productRepository;
        this.categoryService = categoryService;
        this.supplierService = supplierService;
    }

    @Transactional(readOnly = true)
    public List<ProductResponse> findAll() {
        return productRepository.findAll().stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public ProductResponse findById(Long id) {
        return toResponse(findEntity(id));
    }

    @Transactional(readOnly = true)
    public List<ProductResponse> findLowStock() {
        return productRepository.findLowStockProducts().stream().map(this::toResponse).toList();
    }

    @Transactional
    public ProductResponse create(ProductRequest request) {
        if (productRepository.existsBySkuIgnoreCase(request.sku())) {
            throw new BusinessException("Ya existe un producto con el SKU " + request.sku());
        }
        Category category = categoryService.findEntity(request.categoryId());
        Supplier supplier = supplierService.findEntity(request.supplierId());
        Product product = new Product(
                request.sku(),
                request.name(),
                request.price(),
                request.stock(),
                request.minimumStock(),
                category,
                supplier
        );
        return toResponse(productRepository.save(product));
    }

    @Transactional
    public ProductResponse update(Long id, ProductRequest request) {
        Product product = findEntity(id);
        productRepository.findBySkuIgnoreCase(request.sku())
                .filter(existing -> !existing.getId().equals(id))
                .ifPresent(existing -> {
                    throw new BusinessException("Ya existe un producto con el SKU " + request.sku());
                });

        product.setSku(request.sku());
        product.setName(request.name());
        product.setPrice(request.price());
        product.setStock(request.stock());
        product.setMinimumStock(request.minimumStock());
        product.setCategory(categoryService.findEntity(request.categoryId()));
        product.setSupplier(supplierService.findEntity(request.supplierId()));
        return toResponse(product);
    }

    @Transactional
    public void delete(Long id) {
        Product product = findEntity(id);
        productRepository.delete(product);
    }

    @Transactional(readOnly = true)
    public Product findEntity(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado: " + id));
    }

    public ProductResponse toResponse(Product product) {
        return new ProductResponse(
                product.getId(),
                product.getSku(),
                product.getName(),
                product.getPrice(),
                product.getStock(),
                product.getMinimumStock(),
                product.isLowStock(),
                categoryService.toResponse(product.getCategory()),
                supplierService.toResponse(product.getSupplier())
        );
    }
}
