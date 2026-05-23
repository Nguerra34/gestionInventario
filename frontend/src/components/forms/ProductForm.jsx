import React from 'react';
import { PackagePlus } from 'lucide-react';

import { FormPanel } from '../common/FormPanel';
import { SelectField } from '../common/SelectField';
import { TextField } from '../common/TextField';

export function ProductForm({ categories, form, onChange, onSubmit, suppliers }) {
  return (
    <FormPanel title="Nuevo producto" eyebrow="Catalogo" icon={PackagePlus} onSubmit={onSubmit}>
      <TextField label="SKU" name="sku" value={form.sku} onChange={onChange} />
      <TextField label="Nombre" name="name" value={form.name} onChange={onChange} />
      <TextField label="Precio" name="price" type="number" min="0.01" step="0.01" value={form.price} onChange={onChange} />
      <TextField label="Stock" name="stock" type="number" min="0" value={form.stock} onChange={onChange} />
      <TextField label="Stock minimo" name="minimumStock" type="number" min="0" value={form.minimumStock} onChange={onChange} />
      <SelectField label="Categoria" name="categoryId" value={form.categoryId} onChange={onChange}>
        <option value="">Selecciona</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </SelectField>
      <SelectField label="Proveedor" name="supplierId" value={form.supplierId} onChange={onChange}>
        <option value="">Selecciona</option>
        {suppliers.map((supplier) => (
          <option key={supplier.id} value={supplier.id}>
            {supplier.name}
          </option>
        ))}
      </SelectField>
    </FormPanel>
  );
}
