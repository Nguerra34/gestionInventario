import React from 'react';
import { Building2 } from 'lucide-react';

import { FormPanel } from '../common/FormPanel';
import { TextField } from '../common/TextField';

export function SupplierForm({ form, onChange, onSubmit }) {
  return (
    <FormPanel title="Nuevo proveedor" eyebrow="Compras" icon={Building2} onSubmit={onSubmit}>
      <TextField label="Nombre" name="name" value={form.name} onChange={onChange} />
      <TextField label="Documento" name="taxId" value={form.taxId} onChange={onChange} />
      <TextField label="Email" name="email" type="email" value={form.email} onChange={onChange} />
      <TextField label="Telefono" name="phone" value={form.phone} onChange={onChange} />
    </FormPanel>
  );
}
