import React from 'react';
import { Search } from 'lucide-react';

import { formatCurrency } from '../../utils/formatters';

export function ProductTable({ products, query, selectedProductId, onQueryChange, onSelectProduct }) {
  return (
    <div className="panel inventory-panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Productos registrados</p>
          <h2>Inventario actual</h2>
        </div>
        <label className="search-box">
          <Search size={17} />
          <input
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Buscar SKU, nombre, categoria..."
          />
        </label>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>SKU</th>
              <th>Producto</th>
              <th>Categoria</th>
              <th>Proveedor</th>
              <th>Precio</th>
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr
                key={product.id}
                className={String(product.id) === String(selectedProductId) ? 'selected-row' : ''}
                onClick={() => onSelectProduct(product.id)}
              >
                <td>{product.sku}</td>
                <td>{product.name}</td>
                <td>{product.category?.name}</td>
                <td>{product.supplier?.name}</td>
                <td>{formatCurrency(product.price)}</td>
                <td>
                  <span className={`stock-pill ${product.lowStock ? 'low' : ''}`}>
                    {product.stock} / min {product.minimumStock}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
