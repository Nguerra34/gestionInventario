import React from 'react';
import { Save } from 'lucide-react';

export function FormPanel({ title, eyebrow, icon: Icon, onSubmit, children }) {
  return (
    <form
      className="panel form-panel"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <div className="panel-header compact">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
        </div>
        <Icon size={22} />
      </div>
      <div className="form-grid">{children}</div>
      <button className="primary-button" type="submit">
        <Save size={18} />
        Guardar
      </button>
    </form>
  );
}
