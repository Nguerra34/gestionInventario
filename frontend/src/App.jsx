import React from 'react';

import { StatusMessage } from './components/common/StatusMessage';
import { CategoryForm } from './components/forms/CategoryForm';
import { MovementForm } from './components/forms/MovementForm';
import { ProductForm } from './components/forms/ProductForm';
import { SupplierForm } from './components/forms/SupplierForm';
import { AppHeader } from './components/inventory/AppHeader';
import { MetricsGrid } from './components/inventory/MetricsGrid';
import { ProductTable } from './components/inventory/ProductTable';
import { useInventory } from './hooks/useInventory';

export function App() {
  const inventory = useInventory();

  return (
    <main className="app-shell">
      <AppHeader loading={inventory.loading} onRefresh={() => inventory.loadData()} />
      <MetricsGrid metrics={inventory.metrics} />
      <StatusMessage status={inventory.status} />

      <section className="workspace">
        <ProductTable
          products={inventory.filteredProducts}
          query={inventory.query}
          selectedProductId={inventory.selectedProductId}
          onQueryChange={inventory.setQuery}
          onSelectProduct={inventory.selectProduct}
        />
        <MovementForm
          form={inventory.movementForm}
          movements={inventory.movements}
          products={inventory.products}
          onChange={inventory.setMovementForm}
          onSubmit={inventory.createMovement}
        />
      </section>

      <section className="forms-grid">
        <ProductForm
          categories={inventory.categories}
          form={inventory.productForm}
          onChange={inventory.setProductForm}
          onSubmit={inventory.createProduct}
          suppliers={inventory.suppliers}
        />
        <CategoryForm
          form={inventory.categoryForm}
          onChange={inventory.setCategoryForm}
          onSubmit={inventory.createCategory}
        />
        <SupplierForm
          form={inventory.supplierForm}
          onChange={inventory.setSupplierForm}
          onSubmit={inventory.createSupplier}
        />
      </section>
    </main>
  );
}
