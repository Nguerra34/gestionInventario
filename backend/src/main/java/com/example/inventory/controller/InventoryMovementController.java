package com.example.inventory.controller;

import java.net.URI;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.inventory.dto.MovementRequest;
import com.example.inventory.dto.MovementResponse;
import com.example.inventory.service.InventoryMovementService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/movements")
public class InventoryMovementController {

    private final InventoryMovementService movementService;

    public InventoryMovementController(InventoryMovementService movementService) {
        this.movementService = movementService;
    }

    @PostMapping
    public ResponseEntity<MovementResponse> register(@Valid @RequestBody MovementRequest request) {
        MovementResponse response = movementService.register(request);
        return ResponseEntity.created(URI.create("/api/movements/" + response.id())).body(response);
    }

    @GetMapping("/product/{productId}")
    public List<MovementResponse> findByProduct(@PathVariable Long productId) {
        return movementService.findByProduct(productId);
    }
}
