import React from 'react';
import { TrendingDown, TrendingUp } from 'lucide-react';

import { SelectField } from '../common/SelectField';
import { TextField } from '../common/TextField';
import { MovementList } from '../inventory/MovementList';

export function MovementForm({ form, movements, products, onChange, onSubmit }) {
  return (
    <aside className="panel side-panel">
      <div className="panel-header compact">
        <div>
          <p className="eyebrow">Movimientos</p>
          <h2>Entrada o salida</h2>
        </div>
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
        className="form-grid single"
      >
        <SelectField label="Producto" value={form.productId} onChange={onChange} name="productId">
          <option value="">Selecciona</option>
          {products.map((product) => (
            <option key={product.id} value={product.id}>
              {product.sku} - {product.name}
            </option>
          ))}
        </SelectField>
        <SelectField label="Tipo" value={form.type} onChange={onChange} name="type">
          <option value="IN">Entrada</option>
          <option value="OUT">Salida</option>
        </SelectField>
        <TextField label="Cantidad" name="quantity" type="number" min="1" value={form.quantity} onChange={onChange} />
        <TextField label="Motivo" name="reason" value={form.reason} onChange={onChange} />
        <button className="primary-button" type="submit">
          {form.type === 'IN' ? <TrendingUp size={18} /> : <TrendingDown size={18} />}
          Registrar movimiento
        </button>
      </form>

      <MovementList movements={movements} />
    </aside>
  );
}
