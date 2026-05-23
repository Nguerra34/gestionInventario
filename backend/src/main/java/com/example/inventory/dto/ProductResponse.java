package com.example.inventory.dto;

import java.math.BigDecimal;

public record ProductResponse(
        Long id,
        String sku,
        String name,
        BigDecimal price,
        Integer stock,
        Integer minimumStock,
        boolean lowStock,
        CategoryResponse category,
        SupplierResponse supplier
) {
}
