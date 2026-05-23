package com.example.inventory.dto;

import java.time.LocalDateTime;

import com.example.inventory.model.MovementType;

public record MovementResponse(
        Long id,
        Long productId,
        String productSku,
        String productName,
        MovementType type,
        Integer quantity,
        LocalDateTime createdAt,
        String reason,
        Integer resultingStock
) {
}
