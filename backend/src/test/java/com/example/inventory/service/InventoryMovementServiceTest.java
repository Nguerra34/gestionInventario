package com.example.inventory.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.math.BigDecimal;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.test.util.ReflectionTestUtils;

import com.example.inventory.dto.MovementRequest;
import com.example.inventory.dto.MovementResponse;
import com.example.inventory.exception.BusinessException;
import com.example.inventory.model.Category;
import com.example.inventory.model.InventoryMovement;
import com.example.inventory.model.MovementType;
import com.example.inventory.model.Product;
import com.example.inventory.model.Supplier;
import com.example.inventory.repository.InventoryMovementRepository;
import com.example.inventory.repository.ProductRepository;

@ExtendWith(MockitoExtension.class)
class InventoryMovementServiceTest {

    @Mock
    private InventoryMovementRepository movementRepository;

    @Mock
    private ProductService productService;

    @Mock
    private ProductRepository productRepository;

    private InventoryMovementService movementService;
    private Product product;

    @BeforeEach
    void setUp() {
        movementService = new InventoryMovementService(movementRepository, productService, productRepository);
        Category category = new Category("Papeleria", "Articulos de oficina");
        Supplier supplier = new Supplier("Distribuidora Central", "900123456-7", "ventas@test.com", "3001234567");
        product = new Product("PAP-001", "Cuaderno", new BigDecimal("8500"), 10, 3, category, supplier);
        ReflectionTestUtils.setField(product, "id", 1L);
    }

    @Test
    void registerInMovementIncreasesStock() {
        MovementRequest request = new MovementRequest(1L, MovementType.IN, 5, "Compra a proveedor");
        when(productService.findEntity(1L)).thenReturn(product);
        when(movementRepository.save(any(InventoryMovement.class))).thenAnswer(invocation -> invocation.getArgument(0));

        MovementResponse response = movementService.register(request);

        assertThat(response.resultingStock()).isEqualTo(15);
        assertThat(product.getStock()).isEqualTo(15);
        verify(productRepository).save(product);
    }

    @Test
    void registerOutMovementDecreasesStock() {
        MovementRequest request = new MovementRequest(1L, MovementType.OUT, 4, "Venta mostrador");
        when(productService.findEntity(1L)).thenReturn(product);
        when(movementRepository.save(any(InventoryMovement.class))).thenAnswer(invocation -> invocation.getArgument(0));

        MovementResponse response = movementService.register(request);

        assertThat(response.resultingStock()).isEqualTo(6);
        assertThat(product.getStock()).isEqualTo(6);
        verify(productRepository).save(product);
    }

    @Test
    void registerOutMovementFailsWhenStockIsInsufficient() {
        MovementRequest request = new MovementRequest(1L, MovementType.OUT, 11, "Venta mostrador");
        when(productService.findEntity(1L)).thenReturn(product);

        assertThatThrownBy(() -> movementService.register(request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("Stock insuficiente");
    }
}
