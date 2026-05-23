package com.example.inventory.dto;

import com.example.inventory.model.MovementType;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record MovementRequest(
        @NotNull Long productId,
        @NotNull MovementType type,
        @NotNull @Min(1) Integer quantity,
        @NotBlank @Size(max = 180) String reason
) {
}
