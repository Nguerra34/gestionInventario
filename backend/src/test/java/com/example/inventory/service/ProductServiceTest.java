package com.example.inventory.service;

import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.math.BigDecimal;
import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.example.inventory.dto.ProductRequest;
import com.example.inventory.exception.BusinessException;
import com.example.inventory.model.Category;
import com.example.inventory.model.Supplier;
import com.example.inventory.repository.ProductRepository;

@ExtendWith(MockitoExtension.class)
class ProductServiceTest {

    @Mock
    private ProductRepository productRepository;

    @Mock
    private CategoryService categoryService;

    @Mock
    private SupplierService supplierService;

    private ProductService productService;

    @BeforeEach
    void setUp() {
        productService = new ProductService(productRepository, categoryService, supplierService);
    }

    @Test
    void createFailsWhenSkuAlreadyExists() {
        ProductRequest request = new ProductRequest("PAP-001", "Cuaderno", new BigDecimal("8500"), 10, 3, 1L, 1L);
        when(productRepository.existsBySkuIgnoreCase("PAP-001")).thenReturn(true);

        assertThatThrownBy(() -> productService.create(request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("SKU");
    }

    @Test
    void createStoresProductWithCategoryAndSupplier() {
        ProductRequest request = new ProductRequest("PAP-002", "Lapiz", new BigDecimal("1200"), 50, 10, 1L, 2L);
        Category category = new Category("Papeleria", "Articulos de oficina");
        Supplier supplier = new Supplier("Distribuidora Central", "900123456-7", "ventas@test.com", "3001234567");
        when(productRepository.existsBySkuIgnoreCase("PAP-002")).thenReturn(false);
        when(categoryService.findEntity(1L)).thenReturn(category);
        when(supplierService.findEntity(2L)).thenReturn(supplier);
        when(productRepository.save(org.mockito.ArgumentMatchers.any())).thenAnswer(invocation -> invocation.getArgument(0));

        productService.create(request);

        verify(productRepository).save(org.mockito.ArgumentMatchers.argThat(product ->
                product.getSku().equals("PAP-002") && product.getStock().equals(50)
        ));
    }

    @Test
    void findEntityFailsWhenProductDoesNotExist() {
        when(productRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> productService.findEntity(99L))
                .hasMessageContaining("Producto no encontrado");
    }
}
