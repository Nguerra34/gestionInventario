package com.example.inventory.config;

import java.math.BigDecimal;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.example.inventory.model.Category;
import com.example.inventory.model.Product;
import com.example.inventory.model.Supplier;
import com.example.inventory.repository.CategoryRepository;
import com.example.inventory.repository.ProductRepository;
import com.example.inventory.repository.SupplierRepository;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedData(CategoryRepository categoryRepository, SupplierRepository supplierRepository,
                               ProductRepository productRepository) {
        return args -> {
            if (categoryRepository.count() > 0) {
                return;
            }

            Category papeleria = categoryRepository.save(new Category("Papeleria", "Articulos de oficina y estudio"));
            Category aseo = categoryRepository.save(new Category("Aseo", "Insumos de limpieza para el local"));
            Supplier proveedor = supplierRepository.save(new Supplier(
                    "Distribuidora Central",
                    "900123456-7",
                    "ventas@distribuidoracentral.com",
                    "3001234567"
            ));

            productRepository.save(new Product("PAP-001", "Cuaderno universitario", new BigDecimal("8500"), 8, 10,
                    papeleria, proveedor));
            productRepository.save(new Product("ASE-001", "Jabon liquido 1L", new BigDecimal("12500"), 20, 5,
                    aseo, proveedor));
        };
    }
}
