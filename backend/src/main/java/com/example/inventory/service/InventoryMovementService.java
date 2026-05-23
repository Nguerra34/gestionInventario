package com.example.inventory.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.inventory.dto.MovementRequest;
import com.example.inventory.dto.MovementResponse;
import com.example.inventory.exception.BusinessException;
import com.example.inventory.model.InventoryMovement;
import com.example.inventory.model.MovementType;
import com.example.inventory.model.Product;
import com.example.inventory.repository.InventoryMovementRepository;
import com.example.inventory.repository.ProductRepository;

@Service
public class InventoryMovementService {

    private final InventoryMovementRepository movementRepository;
    private final ProductService productService;
    private final ProductRepository productRepository;

    public InventoryMovementService(InventoryMovementRepository movementRepository, ProductService productService,
                                    ProductRepository productRepository) {
        this.movementRepository = movementRepository;
        this.productService = productService;
        this.productRepository = productRepository;
    }

    @Transactional
    public MovementResponse register(MovementRequest request) {
        Product product = productService.findEntity(request.productId());
        if (request.type() == MovementType.OUT && product.getStock() < request.quantity()) {
            throw new BusinessException("Stock insuficiente para retirar " + request.quantity() + " unidades");
        }

        if (request.type() == MovementType.IN) {
            product.increaseStock(request.quantity());
        } else {
            product.decreaseStock(request.quantity());
        }

        InventoryMovement movement = new InventoryMovement(product, request.type(), request.quantity(), request.reason());
        InventoryMovement savedMovement = movementRepository.save(movement);
        productRepository.save(product);
        return toResponse(savedMovement, product.getStock());
    }

    @Transactional(readOnly = true)
    public List<MovementResponse> findByProduct(Long productId) {
        productService.findEntity(productId);
        return movementRepository.findByProductIdOrderByCreatedAtDesc(productId).stream()
                .map(movement -> toResponse(movement, movement.getProduct().getStock()))
                .toList();
    }

    private MovementResponse toResponse(InventoryMovement movement, Integer resultingStock) {
        Product product = movement.getProduct();
        return new MovementResponse(
                movement.getId(),
                product.getId(),
                product.getSku(),
                product.getName(),
                movement.getType(),
                movement.getQuantity(),
                movement.getCreatedAt(),
                movement.getReason(),
                resultingStock
        );
    }
}
