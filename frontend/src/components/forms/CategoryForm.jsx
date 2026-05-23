import React from 'react';
import { Tags } from 'lucide-react';

import { FormPanel } from '../common/FormPanel';
import { TextField } from '../common/TextField';

export function CategoryForm({ form, onChange, onSubmit }) {
  return (
    <FormPanel title="Nueva categoria" eyebrow="Clasificacion" icon={Tags} onSubmit={onSubmit}>
      <TextField label="Nombre" name="name" value={form.name} onChange={onChange} />
      <TextField label="Descripcion" name="description" value={form.description} onChange={onChange} />
    </FormPanel>
  );
}
